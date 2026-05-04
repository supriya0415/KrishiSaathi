"use client";

import { useRouter } from "next/navigation";
import { Languages, Globe, Sparkles } from "lucide-react";
import { useStore } from "@/store/useStore";
import { LANGUAGES } from "@/lib/languages";
import { speakNative } from "@/lib/audio";
import { Card, CardContent } from "./ui/Card";
import Button from "./ui/Button";

export default function LanguageSelector() {
  const router = useRouter();
  const { setLanguage, setAudioEnabled } = useStore();

  const handleLanguageSelect = (langCode: string) => {
    setLanguage(langCode);
    setAudioEnabled(true); // Enable audio by default
    // Redirect to home - auth check will show dashboard
    router.push("/");
  };

  const handleSpeak = (text: string, browserCode: string, e: React.MouseEvent) => {
    e.stopPropagation();
    speakNative(text, browserCode);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Welcome to KrishiSaathi
          </div>
          
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl mb-6 shadow-lg overflow-hidden border border-green-100">
            <img src="/logo_krishisaathi.jpg" alt="KrishiSaathi Logo" className="w-full h-full object-cover" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            KrishiSaathi
          </h1>
          
          <p className="text-xl text-gray-600 mb-2">
            Your AI Agricultural Assistant 🌱
          </p>
          
          <p className="text-gray-500 max-w-md mx-auto">
            Select your preferred language to get personalized farming guidance in your native tongue
          </p>
        </div>

        {/* Language Grid */}
        <Card className="p-8 shadow-2xl border-white/50 bg-white/90 backdrop-blur-xl">
          <CardContent className="p-0">
            <div className="flex items-center gap-2 mb-6">
              <Globe className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-semibold text-gray-900">Choose Your Language</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.code}
                  className="group relative bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-green-500 hover:bg-linear-to-br hover:from-green-50 hover:to-emerald-50 transition-all duration-300 text-left hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                  onClick={() => handleLanguageSelect(lang.code)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-2xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                      {lang.name}
                    </div>
                    <div className="w-8 h-8 bg-gray-100 group-hover:bg-green-100 rounded-full flex items-center justify-center transition-colors">
                      <Languages className="w-4 h-4 text-gray-600 group-hover:text-green-600" />
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-500 mb-3">{lang.englishName}</div>
                  
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>Click to select</span>
                    <span className="group-hover:text-green-600 transition-colors">→</span>
                  </div>
                  
                  {/* Speaker icon - now as a div with onClick handler */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak(lang.name, lang.browserCode, e);
                    }}
                    className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-green-100 hover:text-green-600 shadow-md cursor-pointer"
                    title="Listen to pronunciation"
                  >
                    <span className="text-xs">🔊</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer Info */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Powered by AI • Available in multiple Indian languages
          </p>
        </div>
      </div>
    </div>
  );
}
