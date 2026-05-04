"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/store/useStore";
import { useAuthStore } from "@/store/useAuthStore";
import LanguageSelector from "@/components/LanguageSelector";
import Dashboard from "@/components/Dashboard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Sprout, ArrowRight, Camera, CloudSun, BookOpen, TrendingUp, Heart, Users, Shield, Star } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentLanguage = useStore((state) => state.currentLanguage);
  const languageSelected = useStore((state) => state.languageSelected);
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated, _hasHydrated } = useAuthStore();

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Wait for mount and store hydration
  if (!mounted || !_hasHydrated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl mb-6 shadow-lg overflow-hidden border border-green-100">
            <img src="/logo_krishisaathi.jpg" alt="KrishiSaathi Logo" className="w-full h-full object-cover animate-pulse" />
          </div>
          <LoadingSpinner size="lg" text="Initializing KrishiSaathi..." />
        </div>
      </div>
    );
  }

  const showLanding = searchParams.get('showLanding') === 'true';
  const toDashboard = searchParams.get('to') === 'dashboard';

  // If toDashboard is explicitly requested AND user is authenticated, show dashboard/language selector
  if (toDashboard && isAuthenticated) {
    if (languageSelected && currentLanguage) {
      return <Dashboard />;
    }
    return <LanguageSelector />;
  }

  // If showLanding is true (and not explicitly going to dashboard), show landing page
  if (showLanding) {
    return <LandingPage isAuthenticated={isAuthenticated} />;
  }

  // Default logic:
  // If NOT authenticated, show landing page
  if (!isAuthenticated) {
    return <LandingPage isAuthenticated={false} />;
  }

  // If authenticated, check language
  if (languageSelected && currentLanguage) {
    return <Dashboard />;
  }

  // If authenticated but no language selected
  if (!languageSelected) {
    return <LanguageSelector />;
  }

  // Fallback: show landing page
  return <LandingPage isAuthenticated={isAuthenticated} />;
}

function LandingPage({ isAuthenticated }: { isAuthenticated: boolean }) {
  const router = useRouter();

  const handleAction = () => {
    if (isAuthenticated) {
      // Use router.push to maintain state but change URL params
      router.push("/?to=dashboard");
    } else {
      router.push("/auth");
    }
  };

  const features = [
    {
      icon: Camera,
      title: "Crop Doctor",
      description: "AI-powered plant disease detection",
      color: "bg-red-500",
    },
    {
      icon: CloudSun,
      title: "Weather",
      description: "Real-time weather forecasts",
      color: "bg-blue-500",
    },
    {
      icon: BookOpen,
      title: "Learn",
      description: "Farming tips & techniques",
      color: "bg-green-500",
    },
    {
      icon: TrendingUp,
      title: "Market",
      description: "Crop prices & trends",
      color: "bg-yellow-500",
    },
    {
      icon: Heart,
      title: "Mental Health",
      description: "Farmer wellness support",
      color: "bg-pink-500",
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with farmers",
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-auto">
      {/* Header - Green */}
      <header className="px-4 pt-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center overflow-hidden border border-green-100 shadow-sm">
              <img src="/logo_krishisaathi.jpg" alt="KrishiSaathi Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">KrishiSaathi</h1>
              <p className="text-green-600 text-xs font-medium">AI Agricultural Advisor</p>
            </div>
          </div>
          <button
            onClick={handleAction}
            className="px-5 py-2.5 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-all"
          >
            {isAuthenticated ? "Dashboard" : "Sign In"}
          </button>
        </div>
      </header>

      {/* Hero Section - White */}
      <div className="px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Your Smart
            <br />
            <span className="text-green-600">Farming Partner</span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            Get instant AI advice for crop diseases, weather updates, 
            market prices, and farming techniques in your language.
          </p>
          
          <button
            onClick={handleAction}
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 text-white font-bold text-lg rounded-full hover:bg-green-700 transition-all shadow-xl"
          >
            <span>{isAuthenticated ? "Go to Dashboard" : "Get Started"}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Features Grid - White */}
      <div className="px-4 pb-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-gray-700 font-semibold text-center mb-6 text-lg">
            Everything you need for better farming
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-green-200 hover:bg-green-50/30 transition-all cursor-pointer"
              >
                <div className={`w-10 h-10 ${feature.color} rounded-xl flex items-center justify-center mb-3`}>
                  <feature.icon className="w-5 h-5 text-white" />
                </div>
                <h4 className="text-gray-900 font-semibold text-sm mb-1">{feature.title}</h4>
                <p className="text-gray-500 text-xs">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Indicators - Green Bottom */}
      <div className="px-4 py-8 bg-gradient-to-r from-green-600 via-green-700 to-emerald-800">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-6 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Free to Use</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              <span>AI Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              <span>Farmer First</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
