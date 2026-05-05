import React, { useState } from 'react';
import { Series } from '@/data/seriesData';
import { Button } from '@/components/ui/button';
import { Play, ExternalLink } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

interface SeriesCardProps {
  series: Series;
  onBuyClick?: (series: Series) => void;
}

export const SeriesCard: React.FC<SeriesCardProps> = ({ series, onBuyClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { language } = useApp();

  return (
    <div
      className="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-slate-900 cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Poster Image */}
      <img
        src={series.posterUrl}
        alt={series.name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Content - Always visible at bottom, expands on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform transition-all duration-300">
        {/* Title and Info */}
        <div className="mb-3">
          <h3 className="text-lg font-bold truncate">{series.name}</h3>
          <p className="text-xs text-gray-300 line-clamp-2 mt-1">{series.description}</p>
          {series.year && (
            <p className="text-xs text-gray-400 mt-1">{series.year}</p>
          )}
        </div>

        {/* Genre Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {series.genre.slice(0, 2).map((g) => (
            <span key={g} className="text-xs bg-white/20 px-2 py-1 rounded">
              {g}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {series.type === 'free' && (
            <a
              href={series.telegramPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button
                size="sm"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Watch
              </Button>
            </a>
          )}

          {(series.type === 'paid' || series.type === 'bonus') && (
            <Button
              size="sm"
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              onClick={() => onBuyClick?.(series)}
            >
              <Play className="w-4 h-4 mr-2" />
              {language === 'kyar' ? 'ဝယ်ယူ' : 'Get'}
            </Button>
          )}
        </div>
      </div>

      {/* Type Badge */}
      <div className="absolute top-3 right-3">
        {series.type === 'free' && (
          <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
            FREE
          </span>
        )}
        {series.type === 'paid' && (
          <span className="bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded">
            PAID
          </span>
        )}
        {series.type === 'bonus' && (
          <span className="bg-yellow-600 text-white text-xs font-bold px-2 py-1 rounded">
            VIP
          </span>
        )}
      </div>
    </div>
  );
};
