import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';
import { ChevronRight } from 'lucide-react';

interface ProcessSlideProps {
  slide: Slide;
}

export const ProcessSlide: React.FC<ProcessSlideProps> = ({ slide }) => {
  const isLight = slide.bgType === 'ivory' || slide.bgType === 'white';
  const steps = slide.processSteps || [];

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
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`text-[68px] font-black font-display tracking-tight leading-[1.2] ${
            isLight ? 'text-gray-950' : 'text-white'
          }`}
        >
          {slide.title}
        </motion.h2>
        {slide.highlightText && (
          <p className={`text-[32px] font-semibold ${
            isLight ? 'text-cobalt' : 'text-lime-accent'
          }`}>
            {slide.highlightText}
          </p>
        )}
      </div>

      {/* Horizontal Chevron/Node Process Timeline */}
      <div className="my-auto w-full">
        <div className="flex items-center justify-between w-full relative">
          
          {/* Background Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-current opacity-10 -translate-y-1/2 z-0" />

          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex-1 flex flex-col items-center text-center px-4 relative z-10"
              >
                {/* Node bubble */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-24 h-24 rounded-full flex items-center justify-center font-display font-black text-3xl shadow-lg border transition-all duration-300 ${
                    isLight
                      ? 'bg-white border-gray-200 text-gray-900 hover:border-cobalt hover:text-cobalt'
                      : 'bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-lime-accent hover:text-lime-accent shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                  }`}
                >
                  {(idx + 1).toString().padStart(2, '0')}
                </motion.div>

                {/* Step label (Large) */}
                <h4 className={`text-[30px] font-black tracking-tight mt-6 ${
                  isLight ? 'text-gray-950' : 'text-white'
                }`}>
                  {step.label}
                </h4>

                {/* Optional Step Description */}
                {step.description && (
                  <p className={`text-[24px] leading-[1.3] mt-3 max-w-[280px] ${
                    isLight ? 'text-gray-600 font-medium' : 'text-white/80 font-medium'
                  }`}>
                    {step.description}
                  </p>
                )}
              </motion.div>

              {/* Connecting Chevron (skip on last) */}
              {idx < steps.length - 1 && (
                <div className="text-current opacity-30 z-10 hidden xl:block">
                  <ChevronRight className="w-10 h-10" />
                </div>
              )}
            </React.Fragment>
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
