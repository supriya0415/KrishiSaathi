"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import WeatherCard from "./cards/WeatherCard";
import { 
  Mic, 
  MessageCircle, 
  Camera, 
  BookOpen, 
  Stethoscope, 
  Calendar, 
  BarChart3, 
  Building2,
  Sparkles,
  ArrowRight,
  Heart,
  TrendingUp,
  Users
} from "lucide-react";
import ProfileHeader from "./ProfileHeader";
import AudioButton from "./ui/AudioButton";
import { Card, CardContent } from "./ui/Card";
import Button from "./ui/Button";

export default function Dashboard() {
  const { t, i18n } = useTranslation();
  const currentLanguage = useStore((state) => state.currentLanguage);
  const darkMode = useStore((state) => state.darkMode);
  const router = useRouter();

  useEffect(() => {
    if (currentLanguage) {
      i18n.changeLanguage(currentLanguage);
    }
  }, [currentLanguage, i18n]);

  const navigateTo = (path: string) => {
    router.push(path);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-linear-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-linear-to-br from-green-50 via-emerald-50 to-teal-50'}`}>
      <ProfileHeader />
      
      {/* Welcome Section */}
      <div className="container mx-auto px-3 md:px-4 py-6 md:py-8 max-w-6xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-6 py-4 bg-green-200 text-green-700 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            {t('Welcome')} {t('To Dashboard')}
          </div>
          {/* <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {t('howCanHelp')}
          </h1> */}
          <p className="text-gray-600 max-w-2xl mx-auto">
            {/* {t('dashboardSubtitle')} */}
          </p>
        </div>

        {/* Weather Card - Full Width */}
        <div className="mb-8">
          <WeatherCard />
        </div>

        {/* Quick Actions Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            {t('Quick Actions')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <FeatureCard
              icon={Mic}
              title={t('speak')}
              description={t('askByVoice')}
              gradient="from-purple-700 to-purple-800"
              onClick={() => navigateTo("/voice")}
              audioText={`${t('speak')}. ${t('askByVoice')}`}
              t={t}
            />
            <FeatureCard
              icon={MessageCircle}
              title={t('chat')}
              description={t('typeToAsk')}
              gradient="from-green-600 to-green-700"
              onClick={() => navigateTo("/chat")}
              audioText={`${t('chat')}. ${t('typeToAsk')}`}
              t={t}
            />
            <FeatureCard
              icon={Camera}
              title={t('uploadPhoto')}
              description={t('checkCropDisease')}
              gradient="from-orange-600 to-orange-700"
              onClick={() => navigateTo("/image")}
              audioText={`${t('uploadPhoto')}. ${t('checkCropDisease')}`}
              t={t}
            />
            <FeatureCard
              icon={BookOpen}
              title={t('learn')}
              description={t('listenAndLearn')}
              gradient="from-yellow-600 to-yellow-700"
              onClick={() => navigateTo("/learn")}
              audioText={`${t('learn')}. ${t('listenAndLearn')}`}
              t={t}
            />
            <FeatureCard
              icon={Heart}
              title={t('Mental Health Support')}
              description={t('mental Health Support Desc')}
              gradient="from-pink-600 to-pink-700"
              onClick={() => navigateTo("/mental-health")}
              audioText={`${t('Mental Health Support')}. ${t('mentalHealthSupportDesc')}`}
              t={t}
            />
            <FeatureCard
              icon={TrendingUp}
              title={t('Market price & Trends')}
              description={t('marketPriceAndTrendsDesc')}
              gradient="from-blue-600 to-blue-700"
              onClick={() => navigateTo("/market")}
              audioText={`${t('Market price & Trends')}. ${t('marketPriceAndTrendsDesc')}`}
              t={t}
            />
            <FeatureCard
              icon={Building2}
              title={t('Govt Schemes & Subsidies')}
              description={t('Schemes & Subsidies')}
              gradient="from-green-600 to-green-700"
              onClick={() => navigateTo("/schemes")}
              audioText={`${t('Govt Schemes & Subsidies')}. ${t('Schemes & Subsidies')}`}
              t={t}
            />
            <FeatureCard
              icon={Users}
              title={t('Community Forum')}
              description={t('communityForumDesc')}
              gradient="from-purple-600 to-purple-700"
              onClick={() => navigateTo("/community-forum")}
              audioText={`${t('Community Forum')}. ${t('communityForumDesc')}`}
              t={t}
            />
          </div>
        </div>

        {/* Advanced Features */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            {t('Advanced Features')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <AdvancedFeatureCard
              icon={Stethoscope}
              title={t('cropDoctor')}
              description={t('cropDoctorDesc')}
              gradient="from-teal-600 to-teal-700"
              onClick={() => navigateTo("/crop-doctor")}
              audioText={`${t('cropDoctor')}. ${t('cropDoctorDesc')}`}
              t={t}
            />
            <AdvancedFeatureCard
              icon={Calendar}
              title={t('almanac')}
              description={t('almanacDesc')}
              gradient="from-indigo-600 to-indigo-700"
              onClick={() => navigateTo("/almanac")}
              audioText={`${t('almanac')}. ${t('almanacDesc')}`}
              t={t}
            />
            <AdvancedFeatureCard
              icon={BarChart3}
              title={t('insights')}
              description={t('insightsDesc')}
              gradient="from-blue-600 to-blue-700"
              onClick={() => navigateTo("/insights")}
              audioText={`${t('insights')}. ${t('insightsDesc')}`}
              t={t}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: any;
  title: string;
  description: string;
  gradient: string;
  onClick: () => void;
  audioText: string;
}

function FeatureCard({ icon: Icon, title, description, gradient, onClick, audioText, t }: FeatureCardProps & { t: any }) {
  return (
    <Card 
      hover={true}
      glass={true}
      onClick={onClick}
      className="group relative overflow-hidden"
    >
      <div className={`absolute inset-0 bg-linear-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
      
      <CardContent className="p-6 relative">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`w-16 h-16 bg-linear-to-br ${gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110`}>
            <Icon className="w-8 h-8 text-white" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
          </div>
          
          <div className="flex items-center gap-2 text-green-600 group-hover:text-green-700 transition-colors">
            <span className="text-sm font-medium">{t('getStarted')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
        
        <div className="absolute top-3 right-3">
          <AudioButton text={audioText} className="bg-white/40 hover:bg-white/60 text-gray-800" asInline />
        </div>
      </CardContent>
    </Card>
  );
}

interface AdvancedFeatureCardProps {
  icon: any;
  title: string;
  description: string;
  gradient: string;
  onClick: () => void;
  audioText: string;
  t: any;
}

function AdvancedFeatureCard({ icon: Icon, title, description, gradient, onClick, audioText, t }: AdvancedFeatureCardProps) {
  return (
    <Card 
      hover={true}
      className="group relative overflow-hidden"
    >
      <div className={`absolute inset-0 bg-linear-to-br ${gradient} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
      
      <CardContent className="p-6 relative">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 bg-linear-to-br ${gradient} rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all group-hover:scale-105`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-600 line-clamp-3 mb-3">{description}</p>
            
            <Button 
              size="sm" 
              variant="outline"
              onClick={onClick}
              className="border-green-600 text-green-600 hover:bg-green-50"
            >
              {t('explore')}
            </Button>
          </div>
        </div>
        
        <div className="absolute top-3 right-3">
          <AudioButton text={audioText} className="bg-white/40 hover:bg-white/60 text-gray-800" asInline />
        </div>
      </CardContent>
    </Card>
  );
}

