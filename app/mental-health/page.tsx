"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { ArrowLeft, Heart, Brain, Phone, MessageCircle, Sun, Cloud, Users, Activity, HeadphonesIcon, Smile, Frown } from "lucide-react";
import { useStore } from "@/store/useStore";
import { speakNative } from "@/lib/audio";
import { getLanguageByCode } from "@/lib/languages";
import FarmingBackground from "@/components/FarmingBackground";
import Button from "@/components/ui/Button";

// Mental health content in multiple languages
const mentalHealthContent = {
  'en-IN': {
    title: "Mental Health Support",
    subtitle: "Taking care of your mind is as important as taking care of your crops",
    tips: [
      {
        icon: Sun,
        title: "Start Your Day Right",
        content: "Begin each morning with a few deep breaths. Think about 3 things you're grateful for. A positive start helps face farming challenges.",
        color: "from-yellow-400 to-orange-500"
      },
      {
        icon: Heart,
        title: "Take Regular Breaks",
        content: "Just like fields need rest between crops, your mind needs breaks between tasks. Step away from farming worries regularly.",
        color: "from-pink-400 to-rose-500"
      },
      {
        icon: Users,
        title: "Connect with Fellow Farmers",
        content: "Share experiences with other farmers. You're not alone in facing challenges. Community support strengthens resilience.",
        color: "from-amber-400 to-orange-500"
      },
      {
        icon: Cloud,
        title: "Weather the Storms",
        content: "Just like crops need rain, sometimes challenges help us grow. Every difficult season passes.",
        color: "from-sky-400 to-blue-500"
      }
    ],
    chatPrompts: [
      "How to deal with crop failure and debt stress in UP villages?",
      "Feeling anxious about unpredictable weather affecting my farming in Bundelkhand region?",
      "Struggling with low market prices for my produce in local mandis?",
      "How to stay motivated during farming challenges in Purvanchal?",
      "Coping with farming losses due to floods in eastern UP?",
      "Ways to manage farming uncertainty and financial stress?",
      "Feeling isolated as a farmer in remote UP villages?",
      "How to balance farming with family responsibilities in UP rural areas?",
      "Dealing with pest attacks and crop diseases affecting my livelihood?",
      "Managing water scarcity and irrigation challenges in UP water-scarce regions?"
    ],
    helplines: [
      { name: "Kisan Mitra Helpline", number: "1800-180-1551", available: "24/7" },
      { name: "UP Mental Health Helpline", number: "1800-599-0019", available: "24/7" },
      { name: "Farmers' Distress Helpline", number: "011-2338-1409", available: "9 AM - 6 PM" },
      { name: "UP Agriculture Helpline", number: "1800-180-1801", available: "24/7" },
      { name: "Lucknow District Mental Health Center", number: "0522-250-8252", available: "9 AM - 5 PM" }
    ]
  },
  'hi-IN': {
    title: "Mental Health Support",
    subtitle: "mental health care is as important as crop care",
    tips: [
      {
        icon: Heart,
        title: "Regular breaks",
        content: "Just like fields need rest between crops, your mind needs breaks between tasks. Step away from farming worries regularly.",
        color: "from-pink-400 to-rose-500"
      },
      {
        icon: Sun,
        title: "Connect with farmers",
        content: "Share experiences with other farmers. You're not alone in facing challenges. Community support strengthens resilience.",
        color: "from-amber-400 to-orange-500"
      },
      {
        icon: Cloud,
        title: "Weather the storms",
        content: "Just like crops need rain, sometimes challenges help us grow. Every difficult season passes.",
        color: "from-sky-400 to-blue-500"
      }
    ],
    chatPrompts: [
      "How to deal with crop failure and debt stress in UP villages?",
      "Feeling anxious about unpredictable weather affecting my farming in Bundelkhand region?",
      "Struggling with low market prices for my produce in local mandis?",
      "How to stay motivated during farming challenges in Purvanchal?",
      "Coping with farming losses due to floods in eastern UP?",
      "Ways to manage farming uncertainty and financial stress?",
      "Feeling isolated as a farmer in remote UP villages?",
      "How to balance farming with family responsibilities in UP rural areas?",
      "Dealing with pest attacks and crop diseases affecting my livelihood?",
      "Managing water scarcity and irrigation challenges in UP water-scarce regions?"
    ],
    helplines: [
      { name: "Kisan Mitra Helpline", number: "1800-180-1551", available: "24/7" },
      { name: "UP Mental Health Helpline", number: "1800-599-0019", available: "24/7" },
      { name: "Farmers' Distress Helpline", number: "011-2338-1409", available: "9 AM - 6 PM" },
      { name: "UP Agriculture Helpline", number: "1800-180-1801", available: "24/7" },
      { name: "Lucknow District Mental Health Center", number: "0522-250-8252", available: "9 AM - 5 PM" }
    ]
  },
  'te-IN': {
    title: "Mental Health Support",
    subtitle: "mental health care is as important as crop care",
    tips: [
      {
        icon: Heart,
        title: "Regular breaks",
        content: "Just like fields need rest between crops, your mind needs breaks between tasks. Step away from farming worries regularly.",
        color: "from-pink-400 to-rose-500"
      },
      {
        icon: Sun,
        title: "Connect with farmers",
        content: "Share experiences with other farmers. You're not alone in facing challenges. Community support strengthens resilience.",
        color: "from-amber-400 to-orange-500"
      },
      {
        icon: Cloud,
        title: "Weather the storms",
        content: "Just like crops need rain, sometimes challenges help us grow. Every difficult season passes.",
        color: "from-sky-400 to-blue-500"
      }
    ],
    chatPrompts: [
      "How to deal with crop failure and debt stress in UP villages?",
      "Feeling anxious about unpredictable weather affecting my farming in Bundelkhand region?",
      "Struggling with low market prices for my produce in local mandis?",
      "How to stay motivated during farming challenges in Purvanchal?",
      "Coping with farming losses due to floods in eastern UP?",
      "Ways to manage farming uncertainty and financial stress?",
      "Feeling isolated as a farmer in remote UP villages?",
      "How to balance farming with family responsibilities in UP rural areas?",
      "Dealing with pest attacks and crop diseases affecting my livelihood?",
      "Managing water scarcity and irrigation challenges in UP water-scarce regions?"
    ],
    helplines: [
      { name: "Kisan Mitra Helpline", number: "1800-180-1551", available: "24/7" },
      { name: "UP Mental Health Helpline", number: "1800-599-0019", available: "24/7" },
      { name: "Farmers' Distress Helpline", number: "011-2338-1409", available: "9 AM - 6 PM" },
      { name: "UP Agriculture Helpline", number: "1800-180-1801", available: "24/7" },
      { name: "Lucknow District Mental Health Center", number: "0522-250-8252", available: "9 AM - 5 PM" }
    ]
  },
  'bh-IN': {
    title: "Mental Health Support",
    subtitle: "mental health care is as important as crop care",
    tips: [
      {
        icon: Heart,
        title: "Regular breaks",
        content: "Just like fields need rest between crops, your mind needs breaks between tasks. Step away from farming worries regularly.",
        color: "from-pink-400 to-rose-500"
      },
      {
        icon: Sun,
        title: "Connect with farmers",
        content: "Share experiences with other farmers. You're not alone in facing challenges. Community support strengthens resilience.",
        color: "from-amber-400 to-orange-500"
      },
      {
        icon: Cloud,
        title: "Weather the storms",
        content: "Just like crops need rain, sometimes challenges help us grow. Every difficult season passes.",
        color: "from-sky-400 to-blue-500"
      }
    ],
    chatPrompts: [
      "How to deal with crop failure and debt stress in UP villages?",
      "Feeling anxious about unpredictable weather affecting my farming in Bundelkhand region?",
      "Struggling with low market prices for my produce in local mandis?",
      "How to stay motivated during farming challenges in Purvanchal?",
      "Coping with farming losses due to floods in eastern UP?",
      "Ways to manage farming uncertainty and financial stress?",
      "Feeling isolated as a farmer in remote UP villages?",
      "How to balance farming with family responsibilities in UP rural areas?",
      "Dealing with pest attacks and crop diseases affecting my livelihood?",
      "Managing water scarcity and irrigation challenges in UP water-scarce regions?"
    ],
    helplines: [
      { name: "Kisan Mitra Helpline", number: "1800-180-1551", available: "24/7" },
      { name: "UP Mental Health Helpline", number: "1800-599-0019", available: "24/7" },
      { name: "Farmers' Distress Helpline", number: "011-2338-1409", available: "9 AM - 6 PM" },
      { name: "UP Agriculture Helpline", number: "1800-180-1801", available: "24/7" },
      { name: "Lucknow District Mental Health Center", number: "0522-250-8252", available: "9 AM - 5 PM" }
    ]
  },
  'bn-IN': {
    title: "Mental Health Support",
    subtitle: "mental health care is as important as crop care",
    tips: [
      {
        icon: Sun,
        title: "Start your day well",
        content: "Start every morning with deep breaths. Think about 3 things you are grateful for. A positive start helps in facing farming challenges.",
        color: "from-yellow-400 to-orange-500"
      },
      {
        icon: Users,
        title: "Connect with others",
        content: "Talk to fellow farmers regularly. Share experiences, challenges and successes. You are not alone in this journey.",
        color: "from-blue-400 to-indigo-500"
      },
      {
        icon: Activity,
        title: "Stay physically active",
        content: "Farming is hard work, but take breaks for light stretching. A 10-minute walk can clear your mind and reduce stress.",
        color: "from-green-400 to-emerald-500"
      },
      {
        icon: Brain,
        title: "Manage stress",
        content: "When you feel overwhelmed, step away from work for 15 minutes. Practice deep breathing or listen to soothing music.",
        color: "from-purple-400 to-pink-500"
      },
      {
        icon: Heart,
        title: "Recognize your feelings",
        content: "It's okay to feel sad, anxious or frustrated. Acknowledging emotions is the first step to managing them better.",
        color: "from-red-400 to-rose-500"
      },
      {
        icon: Cloud,
        title: "Weather the storms",
        content: "Just as crops need rain, sometimes challenges help us grow. Every difficult season passes.",
        color: "from-sky-400 to-blue-500"
      }
    ],
    chatPrompts: [
      "I am stressed due to crop failure",
      "How to balance farming and family life?",
      "I am worried about financial pressure",
      "Help me deal with farming uncertainty",
      "I feel lonely as a farmer",
      "How to stay motivated in difficult times?"
    ],
    helplines: [
      { name: "Kisan Mitra Helpline", number: "1800-180-1551", available: "24/7" },
      { name: "Mental Health Helpline", number: "1800-599-0019", available: "24/7" },
      { name: "Farmers' Distress Helpline", number: "011-2338-1409", available: "9 AM - 6 PM" }
    ]
  }
};

export default function MentalHealthPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const currentLanguage = useStore((state) => state.currentLanguage);
  const language = getLanguageByCode(currentLanguage);
  const [selectedTip, setSelectedTip] = useState<number | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    if (currentLanguage) {
      i18n.changeLanguage(currentLanguage);
    }
  }, [currentLanguage, i18n]);

  const content = mentalHealthContent[currentLanguage as keyof typeof mentalHealthContent] || mentalHealthContent['en-IN'];

  // Clean text for speech synthesis
  const cleanTextForSpeech = (text: string): string => {
    return text
      .replace(/'/g, '') // Remove apostrophes only
      .trim();
  };

  const handlePlayTip = (index: number) => {
    const tip = content.tips[index];
    const textToSpeak = `${tip.title}. ${tip.content}`;
    speakNative(textToSpeak, language?.browserCode || "en-IN");
  };

  const handleChatPrompt = (prompt: string) => {
    // Store mental health prompt in sessionStorage for chat to pick up
    sessionStorage.setItem('mentalHealthPrompt', prompt);
    router.push('/chat');
  };

  const handleBackClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { x, y, id: Date.now() };
    setRipples([...ripples, newRipple]);
    
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
    
    setIsExiting(true);
    setTimeout(() => {
      router.push("/");
    }, 300);
  };

  const callHelpline = (number: string) => {
    window.open(`tel:${number}`);
  };

  return (
    <div className={`fixed inset-0 flex flex-col bg-linear-to-br from-rose-50 via-pink-50 to-purple-50 transition-transform duration-300 ${isExiting ? 'translate-x-full' : 'translate-x-0'}`}>
      <FarmingBackground />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <header className="px-2 pt-2 sm:px-3 sm:pt-3">
          <div className="bg-rose-50/70 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-rose-100/50 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 shadow-xl">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleBackClick}
                className="relative p-2 hover:bg-rose-100 rounded-full transition-colors overflow-hidden"
                aria-label="Back to home"
              >
                {ripples.map((ripple) => (
                  <span
                    key={ripple.id}
                    className="absolute rounded-full bg-rose-400/40 animate-ripple pointer-events-none"
                    style={{
                      left: ripple.x,
                      top: ripple.y,
                      width: '20px',
                      height: '20px',
                      transform: 'translate(-50%, -50%)',
                      animation: 'ripple 0.6s ease-out',
                    }}
                  />
                ))}
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-rose-700 relative z-10" />
              </button>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shrink-0 overflow-hidden border border-rose-100">
                <img src="/logo_krishisaathi.jpg" alt="KrishiSaathi Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">{content.title}</h2>
                <p className="text-xs text-gray-600 hidden sm:block">{content.subtitle}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-3 sm:p-4 overflow-y-auto">
          {/* Mental Health Tips */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              Mental Wellness Tips
            </h3>
            <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
              {content.tips.map((tip, index) => {
                const Icon = tip.icon;
                return (
                  <div
                    key={index}
                    className="group relative rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 bg-white/80 hover:bg-white shadow-sm hover:shadow-md"
                  >
                    <div className="p-4 sm:p-6">
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3">
                            <div className={`p-2 rounded-xl bg-linear-to-br ${tip.color} text-white`}>
                              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                            </div>
                            <h3 className="flex-1 text-base sm:text-lg md:text-xl font-bold leading-tight text-gray-800">
                              {tip.title}
                            </h3>
                          </div>
                          <p className="text-sm sm:text-base leading-relaxed pl-11 sm:pl-14 text-gray-600">
                            {tip.content}
                          </p>
                        </div>
                        
                        <button
                          onClick={() => handlePlayTip(index)}
                          className="shrink-0 p-3 sm:p-4 rounded-full transition-all duration-300 shadow-lg bg-rose-50 text-rose-500 hover:bg-rose-100"
                          aria-label="Listen to tip"
                        >
                          <HeadphonesIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chat Prompts */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-blue-600" />
              Talk About Your Feelings
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-4xl mx-auto">
              {content.chatPrompts.map((prompt, index) => (
                <Button
                  key={index}
                  onClick={() => handleChatPrompt(prompt)}
                  className="p-4 bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200 text-left justify-start"
                  variant="outline"
                >
                  <MessageCircle className="w-4 h-4 mr-2 shrink-0" />
                  <span className="text-sm">{prompt}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Helplines */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Phone className="w-5 h-5 text-green-600" />
              Emergency Helplines
            </h3>
            <div className="space-y-3 max-w-4xl mx-auto">
              {content.helplines.map((helpline, index) => (
                <div
                  key={index}
                  className="bg-white/80 rounded-2xl p-4 shadow-sm border border-green-100"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800">{helpline.name}</h4>
                      <p className="text-sm text-gray-600">Available: {helpline.available}</p>
                    </div>
                    <Button
                      onClick={() => callHelpline(helpline.number)}
                      className="bg-green-500 hover:bg-green-600 text-white"
                      size="sm"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      {helpline.number}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mood Check */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-600" />
              How are you feeling today?
            </h3>
            <div className="flex justify-center gap-4 max-w-4xl mx-auto">
              <Button
                onClick={() => handleChatPrompt("I'm feeling good today, but want tips to maintain my mental health")}
                className="p-4 bg-green-50 hover:bg-green-100 text-green-700 border-green-200 flex-col"
                variant="outline"
              >
                <Smile className="w-8 h-8 mb-2" />
                <span className="text-sm">Feeling Good</span>
              </Button>
              <Button
                onClick={() => handleChatPrompt("I'm feeling down and need support with my mental health")}
                className="p-4 bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200 flex-col"
                variant="outline"
              >
                <Frown className="w-8 h-8 mb-2" />
                <span className="text-sm">Feeling Down</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
