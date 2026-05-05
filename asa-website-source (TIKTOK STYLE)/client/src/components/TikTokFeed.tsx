import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Series } from '@/data/series';
import { Button } from '@/components/ui/button';

interface TikTokFeedProps {
  series: Series[];
}

export default function TikTokFeed({ series }: TikTokFeedProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentSeries = series[currentIndex];

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY > 0) {
        // Scroll down
        setCurrentIndex((prev) => (prev + 1) % series.length);
      } else {
        // Scroll up
        setCurrentIndex((prev) => (prev - 1 + series.length) % series.length);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, [series.length]);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handleTouchStart = useRef(0);
  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientY;
    const diff = handleTouchStart.current - touchEnd;

    if (diff > 50) {
      // Swiped up
      setCurrentIndex((prev) => (prev + 1) % series.length);
    } else if (diff < -50) {
      // Swiped down
      setCurrentIndex((prev) => (prev - 1 + series.length) % series.length);
    }
  };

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
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-black overflow-hidden snap-y snap-mandatory"
      onTouchStart={(e) => (handleTouchStart.current = e.touches[0].clientY)}
      onTouchEnd={handleTouchEnd}
    >
      {/* Video Container */}
      <div className="relative w-full h-full flex items-center justify-center">
        <video
          ref={videoRef}
          src={currentSeries.videoPreview}
          className="w-full h-full object-cover"
          loop
          muted={isMuted}
          autoPlay
          playsInline
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 pointer-events-auto">
          {/* Top Controls */}
          <div className="flex justify-between items-start">
            <div className="text-white">
              <h1 className="text-3xl font-black mb-2">Animation by ASA</h1>
              <p className="text-sm text-gray-300">Premium Streaming</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white" />
                )}
              </button>
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-white" />
                ) : (
                  <Volume2 className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
          </div>

          {/* Bottom Content */}
          <div className="space-y-4">
            {/* Series Info */}
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-4xl font-black text-white mb-2">
                    {currentSeries.title}
                  </h2>
                  <p className="text-gray-300 text-sm max-w-md">
                    {currentSeries.description}
                  </p>
                </div>
                <div
                  className={`px-4 py-2 rounded-full border text-sm font-bold whitespace-nowrap ${getTypeColor(
                    currentSeries.type
                  )}`}
                >
                  {currentSeries.type === 'free'
                    ? 'FREE'
                    : currentSeries.type === 'paid'
                      ? `${currentSeries.price} MMK`
                      : 'MIXED'}
                </div>
              </div>

              {/* Metadata */}
              <div className="flex gap-4 text-sm text-gray-400">
                <span>{currentSeries.genre}</span>
                <span>•</span>
                <span>{currentSeries.seasons}</span>
                {currentSeries.rating && (
                  <>
                    <span>•</span>
                    <span>⭐ {currentSeries.rating}</span>
                  </>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <a
                href={currentSeries.telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg"
              >
                Watch on Telegram
              </a>
              {currentSeries.type !== 'free' && (
                <a
                  href="https://t.me/Vivan_saikyo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold py-3 px-6 rounded-lg transition-all shadow-lg"
                >
                  Contact to Buy
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          {series.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex
                  ? 'bg-white w-8'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to series ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
