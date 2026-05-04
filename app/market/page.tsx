"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, Calendar, MapPin, Bell, BarChart3, Info } from "lucide-react";
import { useStore } from "@/store/useStore";
import { speakNative } from "@/lib/audio";
import { getLanguageByCode } from "@/lib/languages";
import FarmingBackground from "@/components/FarmingBackground";
import Button from "@/components/ui/Button";

// Market data in multiple languages
interface Crop {
  name: string;
  currentPrice: string;
  previousPrice: string;
  change: string;
  trend: 'up' | 'down';
  unit: string;
  quality: string;
  description: string;
}

interface MarketNews {
  title: string;
  date: string;
  impact: 'positive' | 'negative' | 'neutral';
  summary: string;
}

interface MarketTip {
  icon: any;
  title: string;
  content: string;
}

interface MarketContent {
  title: string;
  subtitle: string;
  crops: Crop[];
  marketNews: MarketNews[];
  tips: string[];
  marketTips: MarketTip[];
}

const marketContent: { [key: string]: MarketContent } = {
  'en-IN': {
    title: "Market Price & Trends",
    subtitle: "Stay updated with latest crop prices and market trends",
    crops: [
      {
        name: "Wheat (Sharbati)",
        currentPrice: "Rs. 2,850",
        previousPrice: "Rs. 2,780",
        change: "+2.5%",
        trend: "up",
        unit: "quintal",
        quality: "Premium Sharbati",
        description: "Premium Sharbati wheat from western UP, high protein content for export"
      },
      {
        name: "Rice (Basmati)",
        currentPrice: "Rs. 3,450",
        previousPrice: "Rs. 3,380",
        change: "-8.8%",
        trend: "down",
        unit: "quintal",
        quality: "Basmati 1121",
        description: "Premium Basmati 1121 from UP terai region, aromatic long-grain variety"
      },
      {
        name: "Pulses (Masoor Dal)",
        currentPrice: "Rs. 7,200",
        previousPrice: "Rs. 7,500",
        change: "-4.0%",
        trend: "down",
        unit: "quintal",
        quality: "Grade 1",
        description: "Quality Masoor dal from eastern UP, good cooking quality"
      },
      {
        name: "Cotton (Kapas)",
        currentPrice: "Rs. 6,500",
        previousPrice: "Rs. 6,200",
        change: "+4.8%",
        trend: "up",
        unit: "quintal",
        quality: "Medium Staple",
        description: "Medium staple cotton from Bundelkhand region, good fiber quality"
      },
      {
        name: "Sugarcane",
        currentPrice: "Rs. 3,250",
        previousPrice: "Rs. 3,180",
        change: "+2.2%",
        trend: "up",
        unit: "quintal",
        quality: "High Recovery",
        description: "High recovery sugarcane from western UP, suitable for sugar mills"
      },
      {
        name: "Potato (Aloo)",
        currentPrice: "Rs. 1,850",
        previousPrice: "Rs. 1,720",
        change: "+7.6%",
        trend: "up",
        unit: "quintal",
        quality: "Table Variety",
        description: "Table variety potato from Agra region, high yield potential"
      }
    ],
    marketNews: [
      {
        title: "Government Increases MSP for Kharif Crops",
        date: "Today",
        impact: "positive",
        summary: "Minimum Support Price increased by 5-7% for major Kharif crops including wheat, rice, and pulses."
      },
      {
        title: "UP Mandi Prices Rise Due to Demand",
        date: "Yesterday",
        impact: "positive",
        summary: "Local mandis in UP seeing increased demand for quality wheat and basmati rice from export markets."
      },
      {
        title: "Monsoon Forecast Above Normal",
        date: "2 days ago",
        impact: "positive",
        summary: "IMD predicts above-normal monsoon this year, beneficial for Kharif crop production in UP."
      }
    ],
    tips: [
      "Always check daily market prices before selling crops",
      "Consider storing crops during price dips for better returns",
      "Quality produce commands premium prices in UP mandis",
      "Monitor weather forecasts for optimal harvesting times",
      "Join farmer cooperatives for better bargaining power"
    ],
    marketTips: [
      {
        icon: MapPin,
        title: "Regional Variations",
        content: "North India: Higher wheat prices. South India: Better rice rates. West India: Cotton premium markets."
      },
      {
        icon: Info,
        title: "Quality Premiums",
        content: "Grade A wheat commands 10-15% premium. Basmati rice sells 20-25% above regular rice."
      }
    ]
  },
  'bh-IN': {
    title: "बाजार मूल्य और प्रवृत्तियाँ",
    subtitle: "नवीनतम फसल की कीमतों और बाजार प्रवृत्तियों से अपडेट रहें",
    crops: [
      {
        name: "गेहूँ (शारबती)",
        currentPrice: "₹2,850",
        previousPrice: "₹2,780",
        change: "+2.5%",
        trend: "up",
        unit: "क्विंटल",
        quality: "प्रीमियम शारबती",
        description: "पश्चिमी यूपी से प्रीमियम शारबती गेहूं, निर्यात के लिए उच्च प्रोटीन सामग्री"
      },
      {
        name: "चावल (बासमती)",
        currentPrice: "₹3,450",
        previousPrice: "₹3,380",
        change: "-8.8%",
        trend: "down",
        unit: "क्विंटल",
        quality: "बासमती 1121",
        description: "यूपी तराई क्षेत्र से प्रीमियम बासमती 1121, सुगंधित लंबी दाने वाली किस्म"
      },
      {
        name: "दाल (मसूर)",
        currentPrice: "₹7,200",
        previousPrice: "₹7,500",
        change: "-4.0%",
        trend: "down",
        unit: "क्विंटल",
        quality: "ग्रेड 1",
        description: "पूर्वी यूपी से गुणवत्तापूर्ण मसूर, अच्छी खाने की गुणवत्ता"
      },
      {
        name: "कपास (कपास)",
        currentPrice: "₹6,500",
        previousPrice: "₹6,200",
        change: "+4.8%",
        trend: "up",
        unit: "क्विंटल",
        quality: "मध्यम स्टेपल",
        description: "बुंदेलखंड क्षेत्र से मध्यम स्टेपल कपास, अच्छी फाइबर गुणवत्ता"
      },
      {
        name: "गन्ना",
        currentPrice: "₹3,250",
        previousPrice: "₹3,180",
        change: "+2.2%",
        trend: "up",
        unit: "क्विंटल",
        quality: "उच्च पुनर्प्राप्ति",
        description: "पश्चिमी यूपी से उच्च पुनर्प्राप्ति गन्ना, चीनी मिलों के लिए उपयुक्त"
      },
      {
        name: "आलू (आलू)",
        currentPrice: "₹1,850",
        previousPrice: "₹1,720",
        change: "+7.6%",
        trend: "up",
        unit: "क्विंटल",
        quality: "टेबल वैरायटी",
        description: "आगरा क्षेत्र से टेबल वैरायटी आलू, उच्च उपज क्षमता"
      }
    ],
    marketNews: [
      {
        title: "सरकार ने खरीफ फसलों के लिए एमएसपी बढ़ाई",
        date: "आज",
        impact: "positive",
        summary: "गेहूं, चावल और दालों सहित प्रमुख खरीफ फसलों के लिए न्यूनतम समर्थन मूल्य 5-7% बढ़ाई गई।"
      },
      {
        title: "यूपी मंडी की कीमतें मांग के कारण बढ़ीं",
        date: "कल",
        impact: "positive",
        summary: "यूपी की स्थानीय मंडियों में निर्यात बाजारों से गुणवत्तापूर्ण गेहूं और बासमती चावल की बढ़ती मांग देखी जा रही है।"
      },
      {
        title: "मानसून की भविष्यवाणी सामान्य से अधिक",
        date: "2 दिन पहले",
        impact: "positive",
        summary: "आईएमडी ने इस वर्ष सामान्य से अधिक मानसून की भविष्यवाणी की है, जो यूपी में खरीफ फसल उत्पादन के लिए लाभकारी है।"
      }
    ],
    tips: [
      "फसल बेचने से पहले हमेशा दैनिक बाजार की कीमतें जांचें",
      "बेहतर रिटर्न के लिए कीमतों में गिरावट के दौरान फसलों को स्टोर करें",
      "गुणवत्तापूर्ण उत्पाद यूपी की मंडियों में प्रीमियम कीमतों पर बिकते हैं",
      "अधिकतम कटाई के लिए मौसम की भविष्यवाणी की निगरानी करें",
      "बेहतर मोल-भाव की शक्ति के लिए किसान सहकारी समितियों में शामिल हों"
    ],
    marketTips: [
      {
        icon: MapPin,
        title: "क्षेत्रीय भिन्नताएं",
        content: "उत्तर भारत: गेहूं की उच्च कीमतें। दक्षिण भारत: बेहतर चावल की दरें। पश्चिम भारत: कपास प्रीमियम बाजार।"
      },
      {
        icon: Info,
        title: "गुणवत्ता प्रीमियम",
        content: "ग्रेड ए गेहूं 10-15% प्रीमियम पर बिकता है। बासमती चावल नियमित चावल की तुलना में 20-25% अधिक बिकता है।"
      }
    ]
  },
  'hi-IN': {
    title: "बाजार कीमत और प्रवृत्तियां",
    subtitle: "नवीनतम फसल की कीमतों और बाजार प्रवृत्तियों से अपडेट रहें",
    crops: [
      {
        name: "गेहूँ",
        currentPrice: "₹2,450",
        previousPrice: "₹2,380",
        change: "+2.9%",
        trend: "up",
        unit: "quintal",
        quality: "ग्रेड A",
        description: "उच्च प्रोटीन वाले गेहूँ"
      },
      {
        name: "चावल",
        currentPrice: "₹3,200",
        previousPrice: "₹3,150",
        change: "+1.6%",
        trend: "up",
        unit: "quintal",
        quality: "बासमती",
        description: "उच्च मांग की बासमती चावल"
      },
      {
        name: "दाल (मसूर)",
        currentPrice: "₹8,500",
        previousPrice: "₹8,800",
        change: "-3.4%",
        trend: "down",
        unit: "quintal",
        quality: "ग्रेड 1",
        description: "अच्छ गुणवत्ता के साथ मसूर"
      }
    ],
    marketNews: [
      {
        title: "सरकार ने खरीफ फसलों के लिए MSP बढ़ाई",
        date: "आज",
        impact: "positive",
        summary: "गेहूँ, चावल और दालों सहित प्रमुख खरीफ फसलों के लिए न्यूनतम समर्थन कीमत 5-7% बढ़ाई।"
      }
    ],
    tips: [
      "फसल बेचने से पहले हमेशा दैनिक बाजार की कीमतें जांचें",
      "बेहतर रिटर्न के लिए कीमतों में गिरावट के दौरान फसलों को स्टोर करें",
      "गुणवत्तापूर्ण उत्पाद मंडियों में प्रीमियम कीमतों पर बिकते हैं",
      "अधिकतम कटाई के लिए मौसम की भविष्यवाणी की निगरानी करें",
      "बेहतर मोल-भाव के लिए किसान सहकारी समितियों में शामिल हों"
    ],
    marketTips: [
      {
        icon: TrendingUp,
        title: "बेचने का सबसे अच्छा समय",
        content: "फसल काटने के 2-3 सप्ताह बाद बाजार कीमतें सबसे ऊंची होती हैं।"
      }
    ]
  },
  'bn-IN': {
    title: "বাজারের দাম ও প্রবণতি",
    subtitle: "সর্বশেষ ফসলের দাম ও বাজার প্রবণতি সম্পর্কে থাকুন",
    crops: [
      {
        name: "গম",
        currentPrice: "₹2,450",
        previousPrice: "₹2,380",
        change: "+2.9%",
        trend: "up",
        unit: "quintal",
        quality: "গ্রেড A",
        description: "উচ্চ প্রোটিনসহ গম"
      }
    ],
    marketNews: [
      {
        title: "সরকার খরিফ ফসলের জন্য এমএসপি বাড়িয়েছে",
        date: "আজ",
        impact: "positive",
        summary: "গম, চাল ও ডালের মতো প্রধান খরিফ ফসলের জন্য ন্যূনতম সমর্থন মূল্য 5-7% বাড়ানো হয়েছে।"
      }
    ],
    tips: [
      "ফসল বিক্রি করার আগে প্রতিদিনের বাজারের দাম পরীক্ষা করুন",
      "ভালো রিটার্নের জন্য দাম কমে গেলে ফসল মজুদ করুন",
      "মানসম্মত পণ্য বাজারে প্রিমিয়াম দামে বিক্রি হয়",
      "সর্বোত্তম ফসল কাটার সময় আবহাওয়ার পূর্বাভাস পর্যবেক্ষণ করুন",
      "ভালো দরের জন্য কৃষক সমবায় সংস্থায় যোগ দিন"
    ],
    marketTips: [
      {
        icon: TrendingUp,
        title: "বিক্রির সেরা সেরা ভালো সময়",
        content: "ফসল কাটার 2-3 সপ্তাহ পরে বাজারের দাম সবচে থাকে।"
      }
    ]
  }
};

export default function MarketPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const currentLanguage = useStore((state) => state.currentLanguage);
  const language = getLanguageByCode(currentLanguage);
  const [selectedCrop, setSelectedCrop] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'prices' | 'news' | 'tips'>('prices');
  const [isExiting, setIsExiting] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    if (currentLanguage) {
      i18n.changeLanguage(currentLanguage);
    }
  }, [currentLanguage, i18n]);

  const content = marketContent[currentLanguage as keyof typeof marketContent] || marketContent['en-IN'];

  const handlePlayPriceInfo = (crop: Crop) => {
    const priceInfo = `${crop.name} current price is ${crop.currentPrice} per ${crop.unit}, ${crop.change} from last week. ${crop.description}`;
    speakNative(priceInfo, language?.browserCode || "en-IN");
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

  return (
    <div className={`fixed inset-0 flex flex-col bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 transition-transform duration-300 ${isExiting ? 'translate-x-full' : 'translate-x-0'}`}>
      <FarmingBackground />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <header className="px-2 pt-2 sm:px-3 sm:pt-3">
          <div className="bg-blue-50/70 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-blue-100/50 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 shadow-xl">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleBackClick}
                className="relative p-2 hover:bg-blue-100 rounded-full transition-colors overflow-hidden"
                aria-label="Back to home"
              >
                {ripples.map((ripple) => (
                  <span
                    key={ripple.id}
                    className="absolute rounded-full bg-blue-400/40 animate-ripple pointer-events-none"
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
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-blue-700 relative z-10" />
              </button>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shrink-0 overflow-hidden border border-blue-100">
                <img src="/logo_krishisaathi.jpg" alt="KrishiSaathi Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">{content.title}</h2>
                <p className="text-xs text-gray-600 hidden sm:block">{content.subtitle}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="px-3 sm:px-4 py-3">
          <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setActiveTab('prices')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                activeTab === 'prices' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'hover:bg-blue-50 text-gray-700'
              }`}
            >
              <DollarSign className="w-4 h-4 mr-2" />
              {t('Crop Prices')}
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                activeTab === 'news' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'hover:bg-blue-50 text-gray-700'
              }`}
            >
              <Bell className="w-4 h-4 mr-2" />
              {t('Market News')}
            </button>
            <button
              onClick={() => setActiveTab('tips')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                activeTab === 'tips' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'hover:bg-blue-50 text-gray-700'
              }`}
            >
              <Info className="w-4 h-4 mr-2" />
              {t('Market Tips')}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-3 sm:p-4 overflow-y-auto">
          {activeTab === 'prices' && (
            <div className="space-y-3 sm:space-y-4 max-w-6xl mx-auto">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                {t('Current Market Prices')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {content.crops.map((crop, index) => {
                  const TrendIcon = crop.trend === 'up' ? TrendingUp : TrendingDown;
                  return (
                    <div
                      key={index}
                      className={`bg-white rounded-2xl p-4 shadow-lg border-2 transition-all duration-300 cursor-pointer hover:shadow-xl ${
                        selectedCrop === index ? 'border-blue-500 scale-105' : 'border-gray-200 hover:border-blue-300'
                      }`}
                      onClick={() => setSelectedCrop(selectedCrop === index ? null : index)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg font-bold text-gray-800">{crop.name}</h4>
                          <p className="text-sm text-gray-600">{crop.quality} • {crop.unit}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePlayPriceInfo(crop);
                          }}
                          className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                          aria-label="Listen to price info"
                        >
                          <TrendingUp className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between">
                          <span className="text-2xl font-bold text-gray-900">{crop.currentPrice}</span>
                          <div className="flex items-center gap-1">
                            <TrendIcon className={`w-4 h-4 ${crop.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                            <span className={`text-sm font-medium ${crop.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                              {crop.change}
                            </span>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          Previous: {crop.previousPrice}
                        </div>
                      </div>
                      
                      {selectedCrop === index && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {crop.description}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                {t('Market News & Updates')}
              </h3>
              <div className="space-y-3">
                {content.marketNews.map((news, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-4 shadow-lg border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-base font-semibold text-gray-800">{news.title}</h4>
                        <p className="text-sm text-gray-500">{news.date}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        news.impact === 'positive' 
                          ? 'bg-green-100 text-green-700'
                          : news.impact === 'negative'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {news.impact === 'positive' ? '📈 Positive' : 
                         news.impact === 'negative' ? '📉 Negative' : '📊 Neutral'}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {news.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-purple-600" />
                {t('Smart Market Tips')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.marketTips.map((tip, index) => {
                  const IconComponent = tip.icon;
                  return (
                    <div
                      key={index}
                      className="bg-white rounded-2xl p-4 shadow-lg border border-gray-200"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-xl bg-purple-100 text-purple-600">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h4 className="text-base font-semibold text-gray-800">{tip.title}</h4>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {tip.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
