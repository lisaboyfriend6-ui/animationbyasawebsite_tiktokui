import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Menu, X, LogOut } from 'lucide-react';

interface HeaderProps {
  onAdminClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAdminClick }) => {
  const { language, setLanguage, isAdmin, setIsAdmin } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
          ASA
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {/* Language Toggle */}
          <div className="flex gap-2 bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded transition ${
                language === 'en'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('kyar')}
              className={`px-3 py-1 rounded transition ${
                language === 'kyar'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              MM
            </button>
          </div>

          {/* Admin Button */}
          {!isAdmin && (
            <Button
              onClick={onAdminClick}
              variant="ghost"
              className="text-gray-400 hover:text-white"
            >
              {language === 'kyar' ? 'အက်မင်' : 'Admin'}
            </Button>
          )}

          {isAdmin && (
            <Button
              onClick={handleAdminLogout}
              variant="ghost"
              className="text-red-400 hover:text-red-300"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {language === 'kyar' ? 'ထွက်ခွာ' : 'Logout'}
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 p-4 space-y-4">
          {/* Language Toggle */}
          <div className="flex gap-2 bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => {
                setLanguage('en');
                setIsMobileMenuOpen(false);
              }}
              className={`flex-1 px-3 py-1 rounded transition ${
                language === 'en'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => {
                setLanguage('kyar');
                setIsMobileMenuOpen(false);
              }}
              className={`flex-1 px-3 py-1 rounded transition ${
                language === 'kyar'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              MM
            </button>
          </div>

          {/* Admin Button */}
          {!isAdmin && (
            <Button
              onClick={() => {
                onAdminClick?.();
                setIsMobileMenuOpen(false);
              }}
              className="w-full"
              variant="ghost"
            >
              {language === 'kyar' ? 'အက်မင်' : 'Admin'}
            </Button>
          )}

          {isAdmin && (
            <Button
              onClick={handleAdminLogout}
              className="w-full text-red-400 hover:text-red-300"
              variant="ghost"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {language === 'kyar' ? 'ထွက်ခွာ' : 'Logout'}
            </Button>
          )}
        </div>
      )}
    </header>
  );
};
