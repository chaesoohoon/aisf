import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';
import { RotateCcw, LayoutGrid, CheckCircle2 } from 'lucide-react';

interface ClosingSlideProps {
  slide: Slide;
  onReset: () => void;
  onOpenOverview: () => void;
  onStartCourse: () => void;
}

export const ClosingSlide: React.FC<ClosingSlideProps> = ({
  slide,
  onReset,
  onOpenOverview,
  onStartCourse
}) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-24 select-none relative overflow-hidden">
      {/* Absolute Decorative Graphic Grid */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_2px,transparent_2px)] [background-size:36px_36px] z-0" />
      <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-lime-accent via-cobalt to-violet" />

      {/* Top row */}
      <div className="flex justify-between items-center text-2xl font-mono opacity-50 relative z-10">
        <div className="font-bold tracking-widest text-lime-accent">{slide.badge || 'AI WORKER CREATOR'}</div>
        <div>THE국제직업전문학교</div>
      </div>

      {/* Center content */}
      <div className="my-auto text-center space-y-16 relative z-10">
        <div className="space-y-6 max-w-[1300px] mx-auto">
          {/* Main Huge Titles */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-[120px] font-black font-display text-white tracking-widest leading-none text-shadow-subtle"
          >
            {slide.title}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[44px] font-medium text-white/80 tracking-tight"
          >
            {slide.subtitle}
          </motion.p>
        </div>

        {/* Action Button Set */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center items-center gap-8"
        >
          {/* Reset button */}
          <button
            onClick={onReset}
            className="px-8 py-5 rounded-full border-2 border-white/20 hover:border-white/60 hover:bg-white/5 font-sans font-bold text-2xl text-white/80 hover:text-white flex items-center gap-3 transition-all duration-200"
          >
            <RotateCcw className="w-6 h-6" />
            <span>처음부터 보기</span>
          </button>

          {/* Overview toggle */}
          <button
            onClick={onOpenOverview}
            className="px-8 py-5 rounded-full border-2 border-white/20 hover:border-white/60 hover:bg-white/5 font-sans font-bold text-2xl text-white/80 hover:text-white flex items-center gap-3 transition-all duration-200"
          >
            <LayoutGrid className="w-6 h-6" />
            <span>전체 슬라이드 보기</span>
          </button>

          {/* Action Call to Start */}
          <button
            onClick={onStartCourse}
            className="px-10 py-5 rounded-full bg-lime-accent text-black hover:bg-white hover:scale-105 font-sans font-black text-2xl flex items-center gap-3 transition-all duration-300 shadow-2xl"
          >
            <CheckCircle2 className="w-7 h-7 fill-black text-lime-accent" />
            <span>과정 시작하기</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Footer Details */}
      <div className="flex justify-between items-end border-t border-white/10 pt-8 relative z-10">
        <div className="flex gap-12 font-mono text-xl text-white/40">
          <div>
            <span className="text-white/60 block font-semibold mb-1">PROGRAM</span>
            <span className="text-white/80 font-sans font-medium text-2xl">AI CONTENT CREATOR</span>
          </div>
          <div>
            <span className="text-white/60 block font-semibold mb-1">INSTITUTION</span>
            <span className="text-white/80 font-sans font-medium text-2xl">THE국제직업전문학교</span>
          </div>
        </div>

        <div className="font-mono text-2xl text-lime-accent font-bold tracking-widest uppercase">
          Orientation Completed
        </div>
      </div>
    </div>
  );
};
