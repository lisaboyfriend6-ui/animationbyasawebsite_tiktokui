import React, { useState, useRef } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { SeriesFeed } from '@/components/SeriesFeed';
import { PricingSection } from '@/components/PricingSection';
import { Footer } from '@/components/Footer';
import { AdminPanel } from '@/components/AdminPanel';
import { AdminDashboard } from '@/components/AdminDashboard';
import { useApp } from '@/contexts/AppContext';
import { Series } from '@/data/seriesData';
import { getTelegramBasicUrl } from '@/lib/telegram';

export default function Home() {
  const { isAdmin, setIsAdmin } = useApp();
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const seriesFeedRef = useRef<HTMLDivElement>(null);

  const handleAdminLogin = (username: string, password: string): boolean => {
    // Simple authentication - in production, this should be more secure
    if (username === 'ASA' && password === 'moemoe543243') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setShowAdminDashboard(true);
      return true;
    }
    return false;
  };

  const handleSeriesSelect = (series: Series) => {
    if (series.type === 'free') {
      window.open(series.telegramPostUrl, '_blank');
    } else {
      // Open Telegram with pre-filled message for paid series
      const url = getTelegramBasicUrl(series.name);
      window.open(url, '_blank');
    }
  };

  const handleExploreClick = () => {
    seriesFeedRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <Header onAdminClick={() => setShowAdminLogin(true)} />

      {/* Hero Section */}
      <HeroSection onExploreClick={handleExploreClick} />

      {/* Series Feed */}
      <div ref={seriesFeedRef}>
        <SeriesFeed onSeriesSelect={handleSeriesSelect} />
      </div>

      {/* Pricing Section */}
      <PricingSection />

      {/* Footer */}
      <Footer />

      {/* Admin Login Modal */}
      <AdminPanel
        isOpen={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onLogin={handleAdminLogin}
      />

      {/* Admin Dashboard */}
      {showAdminDashboard && isAdmin && (
        <AdminDashboard
          onClose={() => {
            setShowAdminDashboard(false);
            setIsAdmin(false);
          }}
        />
      )}
    </div>
  );
}
