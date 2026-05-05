import React from 'react';
import { PRICING_TIERS } from '@/data/seriesData';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { getTelegramUrl } from '@/lib/telegram';

export const PricingSection: React.FC = () => {
  const { language } = useApp();

  const handlePricingClick = (tierId: string) => {
    const tier = PRICING_TIERS.find((t) => t.id === tierId);
    if (!tier) return;

    const message =
      language === 'kyar' ? tier.telegramMessageKyar : tier.telegramMessage;
    const url = getTelegramUrl(message);
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {language === 'kyar' ? 'စျေးနှုန်းများ' : 'Pricing Plans'}
          </h2>
          <p className="text-gray-400 text-lg">
            {language === 'kyar'
              ? 'သင့်အတွက်အဆင်သင့်ဆုံးအစီအစဉ်ကိုရွေးချယ်ပါ'
              : 'Choose the perfect plan for you'}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PRICING_TIERS.map((tier, index) => (
            <div
              key={tier.id}
              className={`relative rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-105 ${
                index === 2
                  ? 'md:scale-105 border-2 border-gradient-to-r from-purple-600 to-pink-600'
                  : 'border border-slate-700'
              } bg-gradient-to-br from-slate-800 to-slate-900`}
            >
              {/* Recommended Badge */}
              {index === 2 && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center py-2 font-bold text-sm">
                  {language === 'kyar' ? 'အကောင်းဆုံး' : 'MOST POPULAR'}
                </div>
              )}

              <div className={`p-8 ${index === 2 ? 'pt-16' : ''}`}>
                {/* Badge */}
                <div className="text-4xl mb-4">{tier.badge}</div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {language === 'kyar' ? tier.nameKyar : tier.name}
                </h3>

                {/* Price */}
                <div className="mb-6">
                  <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    {tier.price.toLocaleString()}
                  </span>
                  <span className="text-gray-400 ml-2">{tier.currency}</span>
                </div>

                {/* Description */}
                <ul className="space-y-3 mb-8">
                  {(language === 'kyar' ? tier.descriptionKyar : tier.description).map(
                    (item, idx) => (
                      <li key={idx} className="flex items-start text-gray-300">
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={() => handlePricingClick(tier.id)}
                  className={`w-full py-3 font-bold text-lg transition ${
                    index === 2
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
                      : 'bg-slate-700 hover:bg-slate-600 text-white'
                  }`}
                >
                  {language === 'kyar' ? 'ယခုဝယ်ယူ' : 'Get Started'}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-gray-400">
            {language === 'kyar'
              ? 'Telegram မှတစ်ဆင့် ငွေပေးချေပါ'
              : 'Payment via Telegram'}
          </p>
        </div>
      </div>
    </div>
  );
};
