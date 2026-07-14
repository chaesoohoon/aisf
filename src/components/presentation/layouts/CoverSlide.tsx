import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';
import { Play } from 'lucide-react';

interface CoverSlideProps {
  slide: Slide;
  onStart: () => void;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({ slide, onStart }) => {
  const titles = Array.isArray(slide.title) ? slide.title : [slide.title];

  return (
    <div className="w-full h-full flex flex-col justify-between p-24 select-none relative overflow-hidden">
      {/* Decorative Editorial Lines */}
      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-cobalt via-violet to-lime-accent" />
      
      {/* Top Meta Label */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="font-display font-black text-3xl tracking-widest text-lime-accent uppercase">
            {slide.badge || 'AI WORKER CREATOR'}
          </span>
          <div className="h-6 w-px bg-white/20" />
          <span className="font-mono text-2xl text-white/80 tracking-wider font-semibold">
            THE국제직업전문학교
          </span>
        </div>
        <div className="font-mono text-2xl text-white/40 tracking-widest uppercase">
          Orientation Presentation
        </div>
      </div>

      {/* Main Massive Editorial Title */}
      <div className="my-auto flex flex-col justify-start">
        <div className="space-y-4 max-w-[1400px]">
          {titles.map((line, idx) => (
            <motion.h1
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: 'easeOut' }}
              className="text-[120px] font-black font-display text-white tracking-tight leading-[1.1] text-shadow-subtle"
            >
              {line}
            </motion.h1>
          ))}
        </div>

        {/* Decorative divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '400px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-2 bg-lime-accent mt-12 mb-10 shadow-[0_0_15px_#10B981]"
        />

        {/* Subtitle / Program Name */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="space-y-2 border-l-4 border-lime-accent pl-8"
        >
          <p className="text-[38px] font-bold text-white/95">
            {slide.subtitle || 'AI 콘텐츠 크리에이터 과정'}
          </p>
          <p className="text-[26px] font-medium text-white/50 tracking-widest font-display">
            AI CONTENT CREATOR PROGRAM
          </p>
        </motion.div>
      </div>

      {/* Bottom Action Footer */}
      <div className="flex justify-between items-end border-t border-white/10 pt-8">
        <div className="flex gap-12 font-mono text-xl text-white/40">
          <div>
            <span className="text-white/60 block font-semibold mb-1">INSTRUCTOR</span>
            <span className="text-white/80 font-sans font-medium text-2xl">채수훈 CHAE SOO HOON</span>
          </div>
          <div>
            <span className="text-white/60 block font-semibold mb-1">RESOLUTION</span>
            <span>1920 × 1080 [16:9]</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-white text-graphite hover:bg-lime-accent hover:text-black font-sans font-bold text-3xl px-12 py-5 rounded-full flex items-center gap-4 transition-all duration-300 shadow-xl"
        >
          <Play className="w-8 h-8 fill-current" />
          <span>발표 시작하기</span>
        </motion.button>
      </div>
    </div>
  );
};
