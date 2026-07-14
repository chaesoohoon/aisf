import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';

interface GridSlideProps {
  slide: Slide;
}

export const GridSlide: React.FC<GridSlideProps> = ({ slide }) => {
  const isLight = slide.bgType === 'ivory' || slide.bgType === 'white';
  const items = slide.gridItems || [];

  // Determine grid columns count
  const colsClass = items.length === 3 
    ? 'grid-cols-3' 
    : items.length === 5 
      ? 'grid-cols-5' 
      : 'grid-cols-2 lg:grid-cols-4';

  return (
    <div className="w-full h-full flex flex-col justify-between p-24 select-none relative overflow-hidden">
      {/* Top row */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/50' : 'text-white/40'}`}>
        <div>{slide.badge || 'AI WORKER CREATOR'}</div>
        <div>{slide.actTitle}</div>
      </div>

      {/* Slide Header */}
      <div className="space-y-4">
        <motion.h2
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`text-[68px] font-black font-display tracking-tight leading-[1.2] ${
            isLight ? 'text-gray-950' : 'text-white'
          }`}
        >
          {slide.title}
        </motion.h2>
        {slide.subtitle && (
          <p className={`text-[32px] font-medium tracking-tight ${
            isLight ? 'text-gray-500' : 'text-white/60'
          }`}>
            {slide.subtitle}
          </p>
        )}
      </div>

      {/* Grid Content Container */}
      <div className="my-auto">
        <div className={`grid ${colsClass} gap-10`}>
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-10 rounded-4xl border flex flex-col justify-between min-h-[360px] transition-all duration-300 ${
                isLight
                  ? 'bg-white border-gray-200 text-gray-900 shadow-md hover:border-cobalt hover:shadow-xl'
                  : 'bg-white/5 border-white/10 text-white shadow-xl hover:border-lime-accent hover:bg-white/10'
              } ${item.isLarge ? 'col-span-1' : ''}`}
            >
              {/* Card Header (Number or Tag) */}
              <div className="flex justify-between items-start">
                {item.number ? (
                  <span className={`font-mono text-4xl font-black ${
                    isLight ? 'text-cobalt/60' : 'text-lime-accent/80'
                  }`}>
                    {item.number}
                  </span>
                ) : item.tag ? (
                  <span className={`font-mono text-xl font-bold tracking-widest px-4 py-1.5 rounded-full border ${
                    isLight 
                      ? 'bg-gray-100 text-gray-600 border-gray-200' 
                      : 'bg-white/10 text-white/70 border-white/10'
                  }`}>
                    {item.tag}
                  </span>
                ) : (
                  <span className="w-1 h-1" />
                )}
                
                {/* Visual Accent dot */}
                <div className={`w-3 h-3 rounded-full ${
                  isLight ? 'bg-cobalt/20' : 'bg-lime-accent/30'
                }`} />
              </div>

              {/* Card Body */}
              <div className="space-y-4 mt-8">
                <h3 className="text-[34px] font-black tracking-tight leading-[1.2]">
                  {item.title}
                </h3>
                <p className={`text-[25px] leading-[1.4] font-medium ${
                  isLight ? 'text-gray-600' : 'text-white/85'
                }`}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/50' : 'text-white/40'}`}>
        <span>THE국제직업전문학교</span>
        <span>SLIDE {slide.number.toString().padStart(2, '0')}</span>
      </div>
    </div>
  );
};
