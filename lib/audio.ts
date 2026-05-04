/**
 * Native browser speech synthesis utility
 * Used for UI elements like buttons, labels, weather info
 */

export function speakNative(text: string, lang: string = "en-IN"): void {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    console.warn("Speech synthesis not available");
    return;
  }

  try {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    // Add error handling
    utterance.onerror = (event) => {
      // Don't log "interrupted" errors as they're expected
      if (event.error !== 'interrupted') {
        console.warn('Speech synthesis error:', event.error);
      }
    };

    // Try to use a voice that matches the language
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((voice) => voice.lang.startsWith(lang.split('-')[0]));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    // Small delay to ensure clean state
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 50);
  } catch (error) {
    console.error('Error in speakNative:', error);
  }
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Play base64 encoded audio from Sarvam TTS
 * Used for AI chat responses
 */
export function playBase64Audio(base64Audio: string): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const audio = new Audio(`data:audio/wav;base64,${base64Audio}`);
      
      audio.onended = () => resolve();
      audio.onerror = (e) => reject(e);
      
      audio.play().catch(reject);
    } catch (error) {
      reject(error);
    }
  });
}
