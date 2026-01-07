import React, { useState } from 'react';
import { Play, Pause } from 'lucide-react';

const FauxAudio = ({ quoteText, duration = 30 }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex items-center gap-3 p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
      <button
        onClick={handleToggle}
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
          isPlaying
            ? 'bg-[#F24A1D] text-white hover:bg-[#E03E15]'
            : 'bg-white border border-[#D1D5DB] text-[#1F2933] hover:bg-[#F3F4F6]'
        }`}
        aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[#6B7280] mb-2 line-clamp-2">
          {quoteText}
        </p>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => {
            const heights = [12, 16, 20, 16, 12];
            return (
              <div
                key={i}
                className={`w-1 rounded-full transition-all ${
                  isPlaying
                    ? 'bg-[#F24A1D]'
                    : 'bg-[#D1D5DB]'
                }`}
                style={{
                  height: isPlaying ? `${heights[i]}px` : '8px',
                  animation: isPlaying ? `pulse 1s ease-in-out infinite` : 'none',
                  animationDelay: isPlaying ? `${i * 0.15}s` : '0s'
                }}
              />
            );
          })}
          <span className="ml-2 text-xs text-[#6B7280] tabular-nums">
            {duration}s
          </span>
        </div>
      </div>
    </div>
  );
};

export default FauxAudio;

