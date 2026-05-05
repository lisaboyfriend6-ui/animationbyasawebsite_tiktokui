import React from 'react';
import { MessageCircle, Music } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

export const Footer: React.FC = () => {
  const { language } = useApp();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
              ASA
            </h3>
            <p className="text-gray-400 text-sm">
              {language === 'kyar'
                ? 'အနုပညာရုပ်ရှင်များ၏ အကောင်းဆုံးအရင်းအမြစ်'
                : 'Your Premium Animation Streaming Destination'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">
              {language === 'kyar' ? 'လင်ခ်များ' : 'Links'}
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  {language === 'kyar' ? 'ကာတွန်းများ' : 'Series'}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  {language === 'kyar' ? 'စျေးနှုန်းများ' : 'Pricing'}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  {language === 'kyar' ? 'အကျ' : 'FAQ'}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-bold mb-4">
              {language === 'kyar' ? 'ကျွန်ုပ်တို့နှင့်ဆက်သွယ်ပါ' : 'Follow Us'}
            </h4>
            <div className="flex gap-4">
              <a
                href="https://t.me/animationbyasa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-600 transition"
                title="Telegram"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://www.tiktok.com/@animationbyasa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 hover:bg-black transition"
                title="TikTok"
              >
                <Music className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} ASA. {language === 'kyar' ? 'အားလုံးအခွင့်အရေးကာကွယ်ထားသည်။' : 'All rights reserved.'}
          </p>
          <p className="mt-4 md:mt-0">
            {language === 'kyar' ? 'ကျွန်ုပ်တို့နှင့်ဆက်သွယ်ပါ' : 'Contact us'}: @Vivan_saikyo
          </p>
        </div>
      </div>
    </footer>
  );
};
