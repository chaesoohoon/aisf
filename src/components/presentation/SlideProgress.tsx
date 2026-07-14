import React from 'react';
import { Slide } from '../../types';

interface SlideProgressProps {
  slides: Slide[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export const SlideProgress: React.FC<SlideProgressProps> = ({
  slides,
  currentIndex,
  onNavigate
}) => {
  const percentage = ((currentIndex + 1) / slides.length) * 100;
  
  // Define 4 Acts range bounds for segment coloring
  const getActForIndex = (idx: number) => {
    return slides[idx]?.act || 1;
  };

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Visual Segments representation */}
      <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden flex gap-0.5 relative">
        {slides.map((slide, idx) => {
          const isPassed = idx <= currentIndex;
          const isCurrent = idx === currentIndex;
          
          let colorClass = 'bg-white/20';
          if (isPassed) {
            if (slide.act === 1) colorClass = 'bg-lime-accent';
            else if (slide.act === 2) colorClass = 'bg-blue-400';
            else if (slide.act === 3) colorClass = 'bg-violet';
            else colorClass = 'bg-emerald-400';
          }
          if (isCurrent) {
            colorClass += ' ring-2 ring-white/80 animate-pulse';
          }

          return (
            <button
              key={slide.id}
              onClick={() => onNavigate(idx)}
              className={`flex-1 h-full transition-all duration-150 relative group ${colorClass}`}
              title={`슬라이드 ${slide.number}: ${Array.isArray(slide.title) ? slide.title[0] : slide.title}`}
            >
              {/* Tooltip on hover */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-graphite border border-white/20 text-white font-mono text-[14px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 whitespace-nowrap z-50 shadow-2xl">
                {slide.number.toString().padStart(2, '0')}. {Array.isArray(slide.title) ? slide.title[0] : slide.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Numerical and text markers */}
      <div className="flex justify-between items-center text-xl font-mono text-white/50 px-2">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-lime-accent" />
            <span className={getActForIndex(currentIndex) === 1 ? "text-lime-accent font-bold" : ""}>1막. 시작과 공감</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
            <span className={getActForIndex(currentIndex) === 2 ? "text-blue-400 font-bold" : ""}>2막. 성장 과정</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-violet" />
            <span className={getActForIndex(currentIndex) === 3 ? "text-violet font-bold" : ""}>3막. 제작과 성과</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className={getActForIndex(currentIndex) === 4 ? "text-emerald-400 font-bold" : ""}>4막. 신뢰와 출발</span>
          </span>
        </div>

        <div className="flex items-center gap-4 font-bold text-2xl text-white/80">
          <span>PROGRESS</span>
          <span className="text-lime-accent">{Math.round(percentage)}%</span>
          <span className="text-white/20">|</span>
          <span>{currentIndex + 1} <span className="text-white/40">/ {slides.length}</span></span>
        </div>
      </div>
    </div>
  );
};
