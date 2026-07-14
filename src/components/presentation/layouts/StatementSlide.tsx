import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';

interface StatementSlideProps {
  slide: Slide;
}

export const StatementSlide: React.FC<StatementSlideProps> = ({ slide }) => {
  const titles = Array.isArray(slide.title) ? slide.title : [slide.title];
  const isLight = slide.bgType === 'ivory' || slide.bgType === 'white';

  return (
    <div className="w-full h-full flex flex-col justify-between p-24 select-none relative overflow-hidden">
      {/* Decorative Top Segment */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/50' : 'text-white/40'}`}>
        <div>{slide.badge || 'AI WORKER CREATOR'}</div>
        <div>{slide.actTitle}</div>
      </div>

      {/* Centered Large Bold Quote Message */}
      <div className="my-auto max-w-[1500px] mx-auto text-center space-y-10">
        <div className="space-y-6">
          {titles.map((line, idx) => (
            <motion.h2
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: 'easeOut' }}
              className={`text-[78px] font-black font-display tracking-tight leading-[1.2] ${
                isLight ? 'text-gray-950' : 'text-white'
              }`}
            >
              {line}
            </motion.h2>
          ))}
        </div>

        {/* Dynamic Highlight Accent Area */}
        {(slide.highlightText || slide.highlightSub) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className={`inline-block py-6 px-12 rounded-2xl border ${
              isLight 
                ? 'bg-cobalt/5 border-cobalt/10 text-cobalt' 
                : 'bg-lime-accent/10 border-lime-accent/20 text-lime-accent'
            }`}
          >
            {slide.highlightText && (
              <p className="text-[42px] font-bold tracking-tight mb-2">
                {slide.highlightText}
              </p>
            )}
            {slide.highlightSub && (
              <p className={`text-[30px] font-medium opacity-80`}>
                {slide.highlightSub}
              </p>
            )}
          </motion.div>
        )}
      </div>

      {/* Footnote or standard layout indicators */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/50' : 'text-white/40'}`}>
        <span>THE국제직업전문학교</span>
        <span>SLIDE {slide.number.toString().padStart(2, '0')}</span>
      </div>
    </div>
  );
};
