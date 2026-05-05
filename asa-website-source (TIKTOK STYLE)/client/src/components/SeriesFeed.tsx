import React, { useState } from 'react';
import { Series, ALL_SERIES, getSeriesByType } from '@/data/seriesData';
import { SeriesCard } from './SeriesCard';
import { useApp } from '@/contexts/AppContext';

type FilterType = 'all' | 'free' | 'paid';

interface SeriesFeedProps {
  onSeriesSelect?: (series: Series) => void;
}

export const SeriesFeed: React.FC<SeriesFeedProps> = ({ onSeriesSelect }) => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { language } = useApp();

  const getFilteredSeries = () => {
    let series = ALL_SERIES;

    // Apply filter
    if (filter === 'free') {
      series = getSeriesByType('free');
    } else if (filter === 'paid') {
      series = [...getSeriesByType('paid'), ...getSeriesByType('bonus')];
    }

    // Apply search
    if (searchTerm) {
      series = series.filter((s) =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return series;
  };

  const filteredSeries = getFilteredSeries();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            {language === 'kyar' ? 'ကာတွန်းများ' : 'Animation Catalog'}
          </h1>
          <p className="text-gray-400">
            {language === 'kyar'
              ? 'ကြိုက်ရှုက်သည့် အနုပညာရုပ်ရှင်များ ရှာဖွေပါ'
              : 'Discover your favorite animated series'}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder={language === 'kyar' ? 'ရှာဖွေ...' : 'Search series...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 text-white placeholder-gray-500 border border-slate-700 focus:border-purple-500 focus:outline-none transition"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {[
            { value: 'all' as FilterType, label: language === 'kyar' ? 'အားလုံး' : 'All' },
            { value: 'free' as FilterType, label: language === 'kyar' ? 'အခမဲ့' : 'Free' },
            { value: 'paid' as FilterType, label: language === 'kyar' ? 'အခကျသည့်' : 'Paid' },
          ].map((tab) => (
            <button
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`px-4 py-2 rounded-full font-medium transition whitespace-nowrap ${
                filter === tab.value
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Series Grid - TikTok Style */}
        {filteredSeries.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredSeries.map((series) => (
              <SeriesCard
                key={series.id}
                series={series}
                onBuyClick={onSeriesSelect}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              {language === 'kyar'
                ? 'ရှာဖွေမှုနှင့်ကိုက်ညီသည့် အရာများ မရှိပါ'
                : 'No series found matching your search'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
