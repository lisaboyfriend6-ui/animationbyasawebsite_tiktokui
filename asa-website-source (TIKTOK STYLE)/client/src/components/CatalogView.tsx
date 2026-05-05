import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Series } from '@/data/series';
import { Button } from '@/components/ui/button';

interface CatalogViewProps {
  series: Series[];
  onClose: () => void;
}

export default function CatalogView({ series, onClose }: CatalogViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'free' | 'paid' | 'mixed'>(
    'all'
  );
  const [selectedSeries, setSelectedSeries] = useState<Series | null>(null);

  const filteredSeries = series.filter((s) => {
    const matchesSearch = s.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || s.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'free':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'paid':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/50';
      case 'mixed':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-black/80 backdrop-blur-md border-b border-white/10 p-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-black text-white">Series Catalog</h1>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-all"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search series..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:bg-white/15 transition-all"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-3 flex-wrap">
            {(['all', 'free', 'paid', 'mixed'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filterType === type
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {type === 'all'
                  ? 'All Series'
                  : type === 'free'
                    ? 'Free'
                    : type === 'paid'
                      ? 'Paid'
                      : 'Free + Paid'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {selectedSeries ? (
          // Detail View
          <div className="space-y-6">
            <button
              onClick={() => setSelectedSeries(null)}
              className="text-purple-400 hover:text-purple-300 font-semibold transition-all"
            >
              ← Back to Catalog
            </button>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Thumbnail */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-900">
                <img
                  src={selectedSeries.thumbnail}
                  alt={selectedSeries.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h1 className="text-4xl font-black text-white">
                      {selectedSeries.title}
                    </h1>
                    <div
                      className={`px-4 py-2 rounded-full border text-sm font-bold whitespace-nowrap ${getTypeColor(
                        selectedSeries.type
                      )}`}
                    >
                      {selectedSeries.type === 'free'
                        ? 'FREE'
                        : selectedSeries.type === 'paid'
                          ? `${selectedSeries.price} MMK`
                          : 'MIXED'}
                    </div>
                  </div>

                  <p className="text-gray-300 text-lg mb-4">
                    {selectedSeries.description}
                  </p>

                  <div className="space-y-2 text-gray-400">
                    <p>
                      <span className="text-gray-300 font-semibold">Genre:</span>{' '}
                      {selectedSeries.genre}
                    </p>
                    <p>
                      <span className="text-gray-300 font-semibold">
                        Seasons:
                      </span>{' '}
                      {selectedSeries.seasons}
                    </p>
                    {selectedSeries.rating && (
                      <p>
                        <span className="text-gray-300 font-semibold">
                          Rating:
                        </span>{' '}
                        ⭐ {selectedSeries.rating}
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
                  <a
                    href={selectedSeries.telegramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg text-center"
                  >
                    Watch on Telegram
                  </a>
                  {selectedSeries.type !== 'free' && (
                    <a
                      href="https://t.me/Vivan_saikyo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold py-3 px-6 rounded-lg transition-all shadow-lg text-center"
                    >
                      Contact to Buy
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Grid View
          <>
            <p className="text-gray-400 mb-6">
              {filteredSeries.length} series found
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSeries.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedSeries(s)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-900 mb-4 border border-white/10 hover:border-purple-500/50 transition-all">
                    <img
                      src={s.thumbnail}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                      <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {s.title}
                  </h3>

                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">{s.seasons}</p>
                    <div
                      className={`px-3 py-1 rounded-full border text-xs font-bold ${getTypeColor(
                        s.type
                      )}`}
                    >
                      {s.type === 'free'
                        ? 'FREE'
                        : s.type === 'paid'
                          ? `${s.price} MMK`
                          : 'MIXED'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Play({ className }: { className: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
