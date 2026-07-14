import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';
import { Check, AlertCircle } from 'lucide-react';

interface SplitSlideProps {
  slide: Slide;
}

export const SplitSlide: React.FC<SplitSlideProps> = ({ slide }) => {
  const isLight = slide.bgType === 'ivory' || slide.bgType === 'white';
  const titleText = Array.isArray(slide.title) ? slide.title.join(' ') : slide.title;

  return (
    <div className="w-full h-full flex flex-col justify-between p-24 select-none relative overflow-hidden">
      {/* Top Header Row */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/50' : 'text-white/40'}`}>
        <div>{slide.badge || 'AI WORKER CREATOR'}</div>
        <div>{slide.actTitle}</div>
      </div>

      {/* Main 50:50 Layout Container */}
      <div className="my-auto grid grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Big Title and Highlight Subtext */}
        <div className="space-y-10 pr-6 border-r border-dashed border-current/10">
          <motion.h2
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`text-[68px] font-black font-display tracking-tight leading-[1.2] ${
              isLight ? 'text-gray-950' : 'text-white'
            }`}
          >
            {titleText}
          </motion.h2>

          {slide.highlightText && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-[36px] font-medium leading-[1.5] ${
                isLight ? 'text-cobalt font-semibold' : 'text-lime-accent font-semibold'
              }`}
            >
              {slide.highlightText}
            </motion.p>
          )}
        </div>

        {/* Right Side: Before-After, list items, or key stats */}
        <div className="space-y-8 pl-6">
          {/* Case 1: Before & After comparison */}
          {slide.beforeAfter ? (
            <div className="grid grid-cols-2 gap-8 h-full">
              {/* BEFORE CARD */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`p-8 rounded-3xl border ${
                  isLight 
                    ? 'bg-red-500/5 border-red-500/15 text-red-950' 
                    : 'bg-red-950/10 border-red-900/40 text-red-100'
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                  <span className="text-3xl font-black tracking-wider uppercase font-display text-red-500">
                    {slide.beforeAfter.beforeTitle}
                  </span>
                </div>
                <ul className="space-y-4">
                  {slide.beforeAfter.beforeItems.map((item, idx) => (
                    <li key={idx} className="text-[26px] leading-[1.4] opacity-80 flex items-start gap-2">
                      <span className="text-red-500 mt-1.5 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* AFTER CARD */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`p-8 rounded-3xl border ${
                  isLight 
                    ? 'bg-emerald-500/5 border-emerald-500/15 text-emerald-950' 
                    : 'bg-emerald-950/10 border-emerald-900/40 text-emerald-100'
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <Check className="w-8 h-8 text-emerald-500" />
                  <span className="text-3xl font-black tracking-wider uppercase font-display text-emerald-500">
                    {slide.beforeAfter.afterTitle}
                  </span>
                </div>
                <ul className="space-y-4">
                  {slide.beforeAfter.afterItems.map((item, idx) => (
                    <li key={idx} className="text-[26px] leading-[1.4] opacity-90 flex items-start gap-2 font-medium">
                      <span className="text-emerald-500 mt-1.5 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ) : (
            /* Case 2: standard item list with up to 3 points */
            <div className="space-y-8">
              {slide.listItems?.slice(0, 3).map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.15 }}
                  className={`flex gap-6 items-start ${
                    isLight ? 'text-gray-900' : 'text-white'
                  }`}
                >
                  <div className={`mt-2 flex items-center justify-center w-12 h-12 rounded-full font-mono text-[24px] font-bold ${
                    isLight ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-white/90'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-[34px] font-bold tracking-tight">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className={`text-[26px] leading-[1.4] ${
                        isLight ? 'text-gray-600' : 'text-white/85'
                      }`}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Bottom Row */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/50' : 'text-white/40'}`}>
        <span>THE국제직업전문학교</span>
        <span>SLIDE {slide.number.toString().padStart(2, '0')}</span>
      </div>
    </div>
  );
};
