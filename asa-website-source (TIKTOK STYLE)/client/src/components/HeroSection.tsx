import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Zap } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

interface HeroSectionProps {
  onExploreClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  const { language } = useApp();

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-4xl">
          {/* Logo/Brand */}
          <div className="mb-6">
            <h1 className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-4">
              ASA
            </h1>
            <p className="text-xl text-gray-300">
              {language === 'kyar'
                ? 'အနုပညာရုပ်ရှင်များ၏ အကောင်းဆုံးအရင်းအမြစ်'
                : 'Your Premium Animation Streaming Destination'}
            </p>
          </div>

          {/* Tagline */}
          <p className="text-lg md:text-2xl text-gray-400 mb-8 leading-relaxed">
            {language === 'kyar'
              ? 'အခမဲ့ကာတွန်းများမှစ၍ ပရီမီယံစီးရီးများအထိ၊ အားလုံးကိုရှာဖွေပါ။'
              : 'From free classics to premium exclusives, discover your next favorite series.'}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              onClick={onExploreClick}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg px-8 py-6 rounded-lg font-bold"
            >
              <Play className="w-5 h-5 mr-2" />
              {language === 'kyar' ? 'စတင်ကြည့်ရှုပါ' : 'Start Watching'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500/10 text-lg px-8 py-6 rounded-lg font-bold"
            >
              <Zap className="w-5 h-5 mr-2" />
              {language === 'kyar' ? 'ပရီမီယံ' : 'Premium Plans'}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-purple-400">14+</p>
              <p className="text-gray-400 text-sm md:text-base">
                {language === 'kyar' ? 'ကာတွန်း' : 'Series'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-pink-400">6</p>
              <p className="text-gray-400 text-sm md:text-base">
                {language === 'kyar' ? 'အခမဲ့' : 'Free'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-blue-400">∞</p>
              <p className="text-gray-400 text-sm md:text-base">
                {language === 'kyar' ? 'အသက်တာ' : 'Lifetime'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-purple-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
};
