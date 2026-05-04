"use client";

import { useState, useCallback, useEffect } from "react";
import { useStore } from "@/store/useStore";
import { analyzePlantImage } from "@/actions/analyze-image";
import { getSarvamChatCompletion } from "@/actions/sarvam-chat";
import { getWeather } from "@/actions/weather";
import { useStreamingTTS } from "./useStreamingTTS";
import { saveMessage, loadSessionMessages } from "@/actions/chat-storage";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  thinkingText?: string;
  audioBase64?: string;
  imageUrl?: string;
  timestamp: Date;
  isStreaming?: boolean;
}

// Utility to parse thinking text and answer from Sarvam response
function parseThinkingAndAnswer(text: string): { thinking: string; answer: string } {
  // Simple approach: split on thinking tags and extract content
  let thinking = "";
  let answer = text;
  
  // Look for thinking content
  const thinkStart = text.indexOf('<think>');
  const thinkEnd = text.indexOf('</think>');
  
  if (thinkStart !== -1 && thinkEnd !== -1) {
    // Extract thinking content
    thinking = text.substring(thinkStart + 7, thinkEnd).trim();
    
    // Remove thinking tags from answer
    const beforeThink = text.substring(0, thinkStart).trim();
    const afterThink = text.substring(thinkEnd + 8).trim();
    answer = (beforeThink + " " + afterThink).trim();
  } else if (thinkStart !== -1) {
    // Incomplete thinking tag
    thinking = text.substring(thinkStart + 7).trim();
    answer = text.substring(0, thinkStart).trim();
  }
  
  console.log('Simple parsing result:', { thinking, answer, original: text });
  
  return { thinking, answer };
}

export function useChat(ttsEnabled: boolean = true) {
  const [isLoading, setIsLoading] = useState(false);
  const { 
    sessionId, 
    currentLanguage, 
    lat, 
    lon, 
    addMessage: addToStore, 
    updateMessage: updateInStore,
    getSessionMessages,
    setMessages,
    messagesLoaded,
    setMessagesLoaded
  } = useStore();
  const { streamTTS } = useStreamingTTS();

  // Load messages from database on mount (only once per session)
  useEffect(() => {
    if (!messagesLoaded) {
      loadSessionMessages(sessionId).then((result) => {
        if (result.success && result.messages.length > 0) {
          const dbMessages = result.messages.map((msg) => ({
            id: msg.id,
            sessionId: msg.sessionId,
            role: msg.role as "user" | "assistant",
            content: msg.content,
            thinkingText: msg.thinkingText || undefined,
            audioBase64: msg.audioBase64 || undefined,
            imageUrl: msg.imageUrl || undefined,
            timestamp: new Date(msg.timestamp),
          }));
          setMessages(dbMessages);
        }
        setMessagesLoaded(true);
      });
    }
  }, [sessionId, messagesLoaded, setMessages, setMessagesLoaded]);

  // Get messages from Zustand store for current session (in-memory, fast)
  const messages = getSessionMessages(sessionId);

  const addMessage = useCallback((message: Omit<Message, "id" | "timestamp" | "sessionId">) => {
    return addToStore(message);
  }, [addToStore]);

  const sendMessage = useCallback(
    async (text: string, imageBase64?: string) => {
      if (!text.trim() && !imageBase64) return;

      setIsLoading(true);

      try {
        // Add user message
        const userMessage = addMessage({
          role: "user",
          content: text,
          imageUrl: imageBase64 ? `data:image/jpeg;base64,${imageBase64}` : undefined,
        });

        // Build context
        let context: { weather?: string; plantHealth?: string } = {};

        // Get weather if location is available
        if (lat && lon) {
          const weatherResult = await getWeather(lat, lon, currentLanguage.split("-")[0]);
          if (weatherResult.success) {
            context.weather = weatherResult.formatted;
          }
        }

        // Analyze image if provided
        if (imageBase64) {
          const analysisResult = await analyzePlantImage(imageBase64);
          if (analysisResult.success && analysisResult.data) {
            const { disease, probability, treatment, symptoms, prevention } = analysisResult.data;
            context.plantHealth = `Detected: ${disease} (${(probability * 100).toFixed(1)}% confidence). ${
              treatment ? `Treatment: ${treatment}.` : ""
            } ${symptoms ? `Symptoms: ${symptoms}.` : ""} ${prevention ? `Prevention: ${prevention}.` : ""}`;
          }
        }

        // Build conversation history (exclude system messages, keep last 5 messages)
        let conversationMessages = messages.slice(-5).map((msg) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        }));

        // Ensure first message is from user (Sarvam requirement)
        if (conversationMessages.length > 0 && conversationMessages[0].role !== "user") {
          conversationMessages = conversationMessages.slice(1);
        }

        // Add current user message
        conversationMessages.push({
          role: "user",
          content: text,
        });

        // Get AI response
        console.log('Sending to AI:', { messages: conversationMessages, language: currentLanguage, context });
        const chatResult = await getSarvamChatCompletion({
          messages: conversationMessages,
          language: currentLanguage,
          context,
        });

        console.log('AI response:', chatResult);

        if (!chatResult.success || !chatResult.data) {
          throw new Error(chatResult.error || "Failed to get response");
        }

        const fullResponse = chatResult.data.content;
        console.log('Full response:', fullResponse);
        
        // Add assistant message with full response (no thinking tag parsing)
        const assistantMessage = addMessage({
          role: "assistant",
          content: fullResponse,  // Show full response directly
          isStreaming: ttsEnabled,
        });

        // Stream TTS audio in real-time only if enabled
        if (ttsEnabled) {
          streamTTS(fullResponse, {
            language: currentLanguage,
            onComplete: () => {
              // Mark streaming as complete in Zustand store
              updateInStore(assistantMessage.id, { isStreaming: false });
            },
            onError: (error) => {
              console.error("Streaming TTS error:", error);
              updateInStore(assistantMessage.id, { isStreaming: false });
            },
          });
        }

        // Save both messages to database (async, non-blocking)
        Promise.all([
          saveMessage({
            sessionId,
            role: userMessage.role,
            content: userMessage.content,
            imageUrl: userMessage.imageUrl,
          }),
          saveMessage({
            sessionId,
            role: assistantMessage.role,
            content: assistantMessage.content,
            thinkingText: assistantMessage.thinkingText,
          }),
        ]).catch((error) => {
          console.error("Failed to save messages to database:", error);
          // Continue even if DB save fails - messages are in Zustand
        });
      } catch (error) {
        console.error("Chat error:", error);
        addMessage({
          role: "assistant",
          content: "I'm sorry, I encountered an error. Please try again.",
        });
      } finally {
        setIsLoading(false);
      }
    },
    [messages, addMessage, currentLanguage, lat, lon, sessionId, ttsEnabled, streamTTS, updateInStore]
  );

  return {
    messages,
    isLoading,
    sendMessage,
  };
}
