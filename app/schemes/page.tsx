"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Building2,
  Loader2,
  ExternalLink,
  CheckCircle,
  Users,
  Wallet,
  Shield,
  RefreshCw,
  ChevronRight,
  Sparkles,
  Info,
  Calendar
} from "lucide-react";
import { useStore } from "@/store/useStore";
import FarmingBackground from "@/components/FarmingBackground";
import AudioButton from "@/components/ui/AudioButton";

interface Scheme {
  name: string;
  description: string;
  eligibility: string;
  benefits: string;
  link?: string;
  status?: 'active' | 'closed' | 'opening-soon';
  deadline?: string;
  portal?: string;
  helpline?: string;
}

// Comprehensive schemes data with official portals
const schemesData = {
  'en-IN': [
    {
      name: "PM Kisan Samman Nidhi",
      description: "Direct income support scheme for small and marginal farmers. Financial assistance of ₹6,000 per year to eligible farmer families.",
      eligibility: "Small/Marginal farmers, cultivators, sharecroppers, landless agricultural laborers",
      benefits: "₹6,000 per year directly in bank account, 3 equal installments",
      status: "active",
      deadline: "Apply before March 31, 2025",
      portal: "https://pmkisan.gov.in",
      helpline: "1800-180-1551"
    },
    {
      name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
      description: "Crop insurance scheme providing financial protection against crop loss due to natural calamities, pests, and diseases.",
      eligibility: "All farmers growing notified crops, loanee farmers, sharecroppers",
      benefits: "Up to ₹2 lakh per hectare compensation, subsidized premiums (2% for Kharif, 1.5% for Rabi)",
      status: "active",
      deadline: "Enroll before sowing season",
      portal: "https://pmfby.gov.in",
      helpline: "1800-425-9666"
    },
    {
      name: "Pradhan Mantri Krishi Sinchai Yojana (PMKSY)",
      description: "Agricultural infrastructure fund for creating farm assets and improving productivity through mechanization.",
      eligibility: "Individual farmers, groups of farmers, institutions",
      benefits: "40% subsidy for purchasing agricultural equipment, maximum ₹10 lakh",
      status: "active",
      deadline: "Applications accepted throughout the year",
      portal: "https://pmksy.gov.in",
      helpline: "1800-180-1552"
    },
    {
      name: "Soil Health Card Scheme",
      description: "Soil testing and nutrient management program to promote balanced fertilizer use and improve soil health.",
      eligibility: "All farmers owning agricultural land",
      benefits: "Free soil testing, 50% subsidy on balanced fertilizers, soil health recommendations",
      status: "active",
      deadline: "Apply at local Krishi Seva Kendra",
      portal: "https://soilhealth.gov.in",
      helpline: "1800-180-1553"
    },
    {
      name: "e-NAM (National Agriculture Market)",
      description: "Online trading platform for agricultural commodities to ensure better price discovery and transparent trading.",
      eligibility: "Farmers, traders, FPOs, cooperatives",
      benefits: "Better price realization, transparent trading, reduced intermediaries",
      status: "active",
      deadline: "Registration open throughout the year",
      portal: "https://enam.gov.in",
      helpline: "1800-180-1554"
    },
    {
      name: "Kisan Credit Card (KCC)",
      description: "Credit facility for farmers to meet agricultural expenses like seeds, fertilizers, and equipment.",
      eligibility: "All farmers with agricultural land, tenant farmers",
      benefits: "₹3 lakh credit limit, interest subvention of 2% on crop loans, flexible repayment",
      status: "active",
      deadline: "Apply at any scheduled commercial bank",
      portal: "https://www.kcc.gov.in",
      helpline: "1800-180-1555"
    },
    {
      name: "Agriculture Infrastructure Fund (AIF)",
      description: "Financing for setting up post-harvest management infrastructure and community farming assets.",
      eligibility: "FPOs, cooperatives, SHGs, private entrepreneurs",
      benefits: "Interest subvention up to 3%, credit guarantee, term loans up to 2 years",
      status: "opening-soon",
      deadline: "Expected to launch in Q2 2025",
      portal: "https://aif.gov.in",
      helpline: "1800-180-1556"
    },
    // Uttar Pradesh Specific Schemes
    {
      name: "UP Krishi Durghna Yojana",
      description: "Uttar Pradesh agricultural development scheme for investment in farm machinery, irrigation, and infrastructure development.",
      eligibility: "UP farmers with landholding up to 2 hectares, members of registered farmer groups",
      benefits: "50% subsidy on agricultural equipment, 25% subsidy on irrigation equipment, maximum ₹5 lakh",
      status: "active",
      deadline: "Apply before December 31, 2025",
      portal: "https://upagriculture.com",
      helpline: "1800-180-1800"
    },
    {
      name: "UP State Agriculture Production Incentive Scheme",
      description: "Incentive scheme for increasing agricultural production and productivity in Uttar Pradesh.",
      eligibility: "All farmers in UP engaged in agriculture, priority for food grain producers",
      benefits: "Production incentives up to ₹25,000 per farmer, bonus for food grain crops, technical assistance",
      status: "active",
      deadline: "Applications accepted twice a year (Kharif and Rabi)",
      portal: "https://upagripb.gov.in",
      helpline: "1800-180-1801"
    },
    {
      name: "UP Farmer Pension Scheme",
      description: "Pension scheme for small and marginal farmers in Uttar Pradesh providing monthly financial assistance.",
      eligibility: "Small and marginal farmers above 60 years of age with landholding up to 2 hectares",
      benefits: "₹3,000 per month pension, inflation adjustment every 2 years",
      status: "active",
      deadline: "Apply at local Tehsil office",
      portal: "https://sspy.up.gov.in",
      helpline: "1800-180-1802"
    },
    {
      name: "UP Free Seed Distribution Scheme",
      description: "Free distribution of quality certified seeds to farmers in Uttar Pradesh for improved crop productivity.",
      eligibility: "All registered farmers in UP with valid land records, priority to small and marginal farmers",
      benefits: "Free certified seeds (wheat, rice, pulses), 50% subsidy on seed treatment, distribution at local centers",
      status: "active",
      deadline: "Before sowing season",
      portal: "https://upagroseed.in",
      helpline: "1800-180-1803"
    }
  ],
  'hi-IN': [
    {
      name: "पीएम किसन सम्मान निधि",
      description: "छोटे और सीमां किसानों के लिए प्रत्यक्ष आय सहायत",
      eligibility: "छोट/सीमां किसान, शेयर किसान, भूमिा किसान, भूमिाहीन किसान",
      benefits: "प्रति वर्ष ₹6,000, 3 समान बराबर में बैंक खाते",
      status: "active",
      deadline: "31 मार्च 2025 से पहले आवेदन करें",
      portal: "https://pmkisan.gov.in",
      helpline: "1800-180-1551"
    }
  ],
  'bh-IN': [
    {
      name: "PM Kisan Samman Nidhi",
      description: "Direct income support scheme for small and marginal farmers. Financial assistance of 6,000 per year to eligible farmer families.",
      eligibility: "Small/Marginal farmers, cultivators, sharecroppers, landless agricultural laborers",
      benefits: "6,000 per year directly in bank account, 3 equal installments",
      status: "active",
      deadline: "Apply before March 31, 2025",
      portal: "https://pmkisan.gov.in",
      helpline: "1800-180-1551"
    },
    {
      name: "UP Krishi Durghna Yojana",
      description: "Uttar Pradesh agricultural development scheme for investment in farm machinery, irrigation, and infrastructure development.",
      eligibility: "UP farmers with landholding up to 2 hectares, members of registered farmer groups",
      benefits: "50% subsidy on agricultural equipment, 25% subsidy on irrigation equipment, maximum 5 lakh",
      status: "active",
      deadline: "Apply before December 31, 2025",
      portal: "https://upagriculture.com",
      helpline: "1800-180-1800"
    },
    {
      name: "UP State Agriculture Production Incentive Scheme",
      description: "Incentive scheme for increasing agricultural production and productivity in Uttar Pradesh.",
      eligibility: "All farmers in UP engaged in agriculture, priority for food grain producers",
      benefits: "Production incentives up to 25,000 per farmer, bonus for food grain crops, technical assistance",
      status: "active",
      deadline: "Applications accepted twice a year (Kharif and Rabi)",
      portal: "https://upagripb.gov.in",
      helpline: "1800-180-1801"
    },
    {
      name: "UP Farmer Pension Scheme",
      description: "Pension scheme for small and marginal farmers in Uttar Pradesh providing monthly financial assistance.",
      eligibility: "Small and marginal farmers above 60 years of age with landholding up to 2 hectares",
      benefits: "3,000 per month pension, inflation adjustment every 2 years",
      status: "active",
      deadline: "Apply at local Tehsil office",
      portal: "https://sspy.up.gov.in",
      helpline: "1800-180-1802"
    },
    {
      name: "UP Free Seed Distribution Scheme",
      description: "Free distribution of quality certified seeds to farmers in Uttar Pradesh for improved crop productivity.",
      eligibility: "All registered farmers in UP with valid land records, priority to small and marginal farmers",
      benefits: "Free certified seeds (wheat, rice, pulses), 50% subsidy on seed treatment, distribution at local centers",
      status: "active",
      deadline: "Before sowing season",
      portal: "https://upagroseed.in",
      helpline: "1800-180-1803"
    }
  ]
};

export default function SchemesPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const currentLanguage = useStore((state) => state.currentLanguage);
  
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    if (currentLanguage) {
      i18n.changeLanguage(currentLanguage);
    }
  }, [currentLanguage, i18n]);

  useEffect(() => {
    loadSchemes();
  }, [currentLanguage]);

  const loadSchemes = async () => {
    setLoading(true);
    try {
      // Use comprehensive schemes data instead of API call
      const data = { 
        success: true, 
        schemes: schemesData[currentLanguage as keyof typeof schemesData] || schemesData['en-IN']
      };
      setSchemes(data.schemes as Scheme[]);
    } catch (error) {
      console.error("Error loading schemes:", error);
    }
    setLoading(false);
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

  const getSchemeIcon = (name: string) => {
    if (name.toLowerCase().includes('kisan')) return <Wallet className="w-6 h-6" />;
    if (name.toLowerCase().includes('bima') || name.toLowerCase().includes('insurance')) return <Shield className="w-6 h-6" />;
    if (name.toLowerCase().includes('credit') || name.toLowerCase().includes('kcc')) return <Building2 className="w-6 h-6" />;
    return <Users className="w-6 h-6" />;
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'closed':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'opening-soon':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getSchemelinear = (idx: number) => {
    const linears = [
      "from-emerald-500 to-teal-600",
      "from-blue-500 to-indigo-600",
      "from-purple-500 to-violet-600",
      "from-orange-500 to-amber-600",
      "from-pink-500 to-rose-600",
    ];
    return linears[idx % linears.length];
  };

  const getSchemeCardBg = (idx: number) => {
    const backgrounds = [
      "rgba(16, 185, 129, 0.1)",
      "rgba(59, 130, 246, 0.1)",
      "rgba(139, 92, 246, 0.1)",
      "rgba(249, 115, 22, 0.1)",
      "rgba(236, 72, 153, 0.1)",
    ];
    return backgrounds[idx % backgrounds.length];
  };

  return (
    <div className={`fixed inset-0 flex flex-col bg-linear-to-br from-amber-50 via-orange-50 to-yellow-50 transition-transform duration-300 ${isExiting ? 'translate-x-full' : 'translate-x-0'}`}>
      <FarmingBackground />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Header */}
        <header className="px-2 pt-2 sm:px-3 sm:pt-3">
          <div className="bg-white/70 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-amber-100/50 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 shadow-xl">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleBackClick}
                className="relative p-2 hover:bg-amber-100 rounded-full transition-colors overflow-hidden"
                aria-label="Back to home"
              >
                {ripples.map((ripple) => (
                  <span
                    key={ripple.id}
                    className="absolute rounded-full bg-amber-400/40 animate-ripple pointer-events-none"
                    style={{
                      left: ripple.x,
                      top: ripple.y,
                      width: '20px',
                      height: '20px',
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                ))}
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700 relative z-10" />
              </button>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shrink-0 overflow-hidden border border-amber-100">
                <img src="/logo_krishisaathi.jpg" alt="KrishiSaathi Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">{t('govSchemes')}</h2>
                <p className="text-xs text-gray-600 hidden sm:block">{t('govSchemesDesc')}</p>
              </div>
              <button
                onClick={loadSchemes}
                className="p-2 hover:bg-amber-100 rounded-full transition-colors"
                disabled={loading}
              >
                <RefreshCw className={`w-5 h-5 text-amber-600 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-3 sm:p-4 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-4">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-amber-600" />
                  <p className="text-gray-600">{t('loadingSchemes')}...</p>
                </div>
              </div>
            ) : schemes.length > 0 ? (
              <>
                {/* Info Banner */}
                <div className="bg-linear-to-r from-amber-100 to-orange-100 rounded-2xl p-4 border border-amber-200/50 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-amber-800 mb-1">{t('schemesInfo')}</h4>
                    <p className="text-sm text-amber-700">{t('schemesInfoDesc')}</p>
                  </div>
                </div>

                {/* Schemes List */}
                <div className="space-y-4">
                  {schemes.map((scheme, idx) => {
                    const IconComponent = getSchemeIcon(scheme.name);
                    return (
                      <div 
                        key={idx}
                        className="bg-white/80 backdrop-blur-xl rounded-2xl border border-white/40 overflow-hidden hover:shadow-lg transition-all"
                        style={{ background: getSchemeCardBg(idx) }}
                      >
                        <div 
                          className="p-5 cursor-pointer"
                          onClick={() => setSelectedScheme(selectedScheme?.name === scheme.name ? null : scheme)}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <div className={`p-3 rounded-xl bg-linear-to-br ${getSchemelinear(idx)} text-white shrink-0`}>
                                  {IconComponent}
                                </div>
                                <div>
                                  <h3 className="font-bold text-gray-800">{scheme.name}</h3>
                                  <div className="flex items-center gap-2 mt-1">
                                    {scheme.status && (
                                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(scheme.status)}`}>
                                        {scheme.status === 'active' ? '🟢 Active' : 
                                         scheme.status === 'closed' ? '🔴 Closed' : '🟡 Opening Soon'}
                                      </span>
                                    )}
                                    {scheme.deadline && (
                                      <span className="text-xs text-gray-500">
                                        📅 {scheme.deadline}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <AudioButton 
                                  text={`${scheme.name}. ${scheme.description}. ${t('eligibility')}: ${scheme.eligibility}. ${t('benefits')}: ${scheme.benefits}`} 
                                />
                              </div>
                              <p className="text-sm text-gray-600 line-clamp-2">{scheme.description}</p>
                            </div>
                            <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${selectedScheme?.name === scheme.name ? 'rotate-90' : ''}`} />
                          </div>
                          
                          {/* Expanded Details */}
                          {selectedScheme?.name === scheme.name && (
                            <div className="px-5 pb-5 pt-0 space-y-4 border-t border-gray-100">
                              <div className="pt-4">
                                <div className="flex items-center gap-2 mb-2">
                                  <Users className="w-4 h-4 text-gray-500" />
                                  <h4 className="font-semibold text-gray-700">{t('eligibility')}</h4>
                                </div>
                                <p className="text-sm text-gray-600 pl-6">{scheme.eligibility}</p>
                              </div>

                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                                  <h4 className="font-semibold text-gray-700">{t('benefits')}</h4>
                                </div>
                                <p className="text-sm text-gray-600 pl-6">{scheme.benefits}</p>
                              </div>

                              {scheme.deadline && (
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Calendar className="w-4 h-4 text-amber-500" />
                                    <h4 className="font-semibold text-gray-700">{t('deadline')}</h4>
                                  </div>
                                  <p className="text-sm text-gray-600 pl-6">{scheme.deadline}</p>
                                </div>
                              )}

                              {scheme.portal && (
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <ExternalLink className="w-4 h-4 text-blue-500" />
                                    <h4 className="font-semibold text-gray-700">{t('officialPortal')}</h4>
                                  </div>
                                  <a
                                    href={scheme.portal}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`flex items-center justify-center gap-2 w-full py-3 bg-linear-to-r ${getSchemelinear(idx)} text-white rounded-xl font-semibold hover:opacity-90 transition-all`}
                                  >
                                    {t('applyNow')}
                                    <ExternalLink className="w-4 h-4" />
                                  </a>
                                </div>
                              )}

                              {scheme.helpline && (
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Info className="w-4 h-4 text-blue-500" />
                                    <h4 className="font-semibold text-gray-700">{t('helpline')}</h4>
                                  </div>
                                  <a
                                    href={`tel:${scheme.helpline}`}
                                    className={`flex items-center justify-center gap-2 w-full py-3 bg-linear-to-r ${getSchemelinear(idx)} text-white rounded-xl font-semibold hover:opacity-90 transition-all`}
                                  >
                                    📞 {scheme.helpline}
                                  </a>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Help Section */}
                <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-5 border border-white/40">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">{t('needHelp')}</h4>
                      <p className="text-sm text-gray-600 mb-3">{t('needHelpDesc')}</p>
                      
                      {/* UP Agriculture Department Websites */}
                      <div className="space-y-3">
                        <h5 className="font-medium text-gray-800 mb-2">{t('upAgriWebsites')}</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <a
                            href="https://upagriculture.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors"
                          >
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <h6 className="font-semibold text-blue-800">UP Agriculture</h6>
                              <p className="text-sm text-gray-600">upagriculture.com</p>
                            </div>
                          </a>
                          
                          <a
                            href="https://upagripb.gov.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
                          >
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                              <Users className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <h6 className="font-semibold text-green-800">UP Agri Board</h6>
                              <p className="text-sm text-gray-600">upagripb.gov.in</p>
                            </div>
                          </a>
                          
                          <a
                            href="https://caneup.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg border border-orange-200 hover:bg-orange-100 transition-colors"
                          >
                            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                              <Calendar className="w-5 h-5 text-orange-600" />
                            </div>
                            <div>
                              <h6 className="font-semibold text-orange-800">UP Cane Board</h6>
                              <p className="text-sm text-gray-600">caneup.in</p>
                            </div>
                          </a>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => router.push('/chat')}
                        className="mt-4 px-4 py-2 bg-linear-to-r from-amber-500 to-orange-600 text-white rounded-lg text-sm font-medium hover:from-amber-600 hover:to-orange-700 transition-all"
                      >
                        {t('askAboutSchemes')}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <Building2 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500">{t('noSchemesFound')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
