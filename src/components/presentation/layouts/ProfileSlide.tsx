import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';
import { User, Award, ShieldCheck, Heart } from 'lucide-react';

interface ProfileSlideProps {
  slide: Slide;
}

export const ProfileSlide: React.FC<ProfileSlideProps> = ({ slide }) => {
  const isLight = slide.bgType === 'ivory' || slide.bgType === 'white';

  // Get icons for different lists
  const getIconForIndex = (index: number) => {
    if (isLight) {
      switch (index) {
        case 0: return <Award className="w-10 h-10 text-cobalt" />;
        case 1: return <ShieldCheck className="w-10 h-10 text-violet" />;
        default: return <Heart className="w-10 h-10 text-emerald-600" />;
      }
    } else {
      switch (index) {
        case 0: return <Award className="w-10 h-10 text-lime-accent" />;
        case 1: return <ShieldCheck className="w-10 h-10 text-blue-400" />;
        default: return <Heart className="w-10 h-10 text-violet" />;
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-24 select-none relative overflow-hidden">
      {/* Top Header Row */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-900/60' : 'text-white/40'}`}>
        <div>{slide.badge || 'CHAE SOO HOON'}</div>
        <div>{slide.actTitle}</div>
      </div>

      {/* Main Container */}
      <div className="my-auto grid grid-cols-12 gap-16 items-center">
        
        {/* Left Panel: Typographic Stamp / ID card */}
        <div className={`col-span-5 space-y-8 pr-8 border-r border-dashed ${isLight ? 'border-gray-300' : 'border-white/10'}`}>
          <span className={`font-mono text-xl tracking-widest px-4 py-1.5 rounded-full font-semibold uppercase ${
            isLight ? 'bg-cobalt/10 border border-cobalt/20 text-cobalt' : 'bg-lime-accent/10 border border-lime-accent/20 text-lime-accent'
          }`}>
            {slide.subtitle || 'INSTRUCTOR'}
          </span>

          <div className="space-y-4">
            <h3 className={`font-mono text-4xl tracking-widest uppercase ${isLight ? 'text-gray-950/40' : 'text-white/40'}`}>
              CHAE SOO HOON
            </h3>
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className={`text-[72px] font-black font-display tracking-tight leading-none ${isLight ? 'text-gray-950' : 'text-white'}`}
            >
              채수훈 강사
            </motion.h2>
          </div>

          {/* Styled Abstract Stamp Frame instead of stock photo */}
          <div className={`relative h-[340px] w-full rounded-3xl overflow-hidden flex flex-col items-center justify-center p-8 text-center space-y-4 border ${
            isLight ? 'bg-gray-50 border-gray-200' : 'bg-white/5 border-white/10'
          }`}>
            {/* Background Stamp grid */}
            <div className={`absolute inset-0 opacity-10 ${isLight ? 'bg-[radial-gradient(#000_1px,transparent_1px)]' : 'bg-[radial-gradient(#fff_1px,transparent_1px)]'} [background-size:24px_24px]`} />
            <div className={`absolute top-4 left-4 font-mono text-[16px] ${isLight ? 'text-gray-950/30' : 'text-white/30'}`}>[PORTFOLIO STAMP]</div>
            
            <div className={`p-5 rounded-full border relative ${isLight ? 'bg-gray-100 border-gray-300' : 'bg-white/10 border-white/20'}`}>
              <User className={`w-24 h-24 ${isLight ? 'text-gray-900/80' : 'text-white/80'}`} />
            </div>

            <div>
              <p className={`font-display font-black text-2xl tracking-widest ${isLight ? 'text-gray-950' : 'text-white'}`}>15+ YEARS DESIGN EXP</p>
              <p className={`font-mono text-xl mt-1 ${isLight ? 'text-gray-950/40' : 'text-white/40'}`}>THE국제직업전문학교</p>
            </div>
          </div>
        </div>

        {/* Right Panel: Experience Points */}
        <div className="col-span-7 space-y-10">
          <div className="space-y-4">
            <h3 className={`text-[46px] font-black tracking-tight ${
              isLight ? 'text-gray-950' : 'text-white'
            }`}>
              {slide.title}
            </h3>
            {slide.highlightText && (
              <p className={`text-[30px] font-semibold leading-relaxed ${isLight ? 'text-cobalt' : 'text-lime-accent'}`}>
                {slide.highlightText}
              </p>
            )}
          </div>

          <div className="space-y-6">
            {slide.listItems?.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className={`flex items-start gap-6 p-6 rounded-2xl border ${
                  isLight ? 'bg-gray-50 border-gray-200' : 'bg-white/5 border-white/10'
                }`}
              >
                <div className={`p-3 rounded-xl border mt-1 ${isLight ? 'bg-gray-100 border-gray-300' : 'bg-white/5 border-white/10'}`}>
                  {getIconForIndex(idx)}
                </div>
                <div className="space-y-1 flex-1">
                  <h4 className={`text-[28px] font-bold tracking-tight ${isLight ? 'text-gray-950' : 'text-white'}`}>
                    {item.title}
                  </h4>
                  {item.description && (
                    <p className={`text-[24px] leading-[1.4] font-medium ${isLight ? 'text-gray-600' : 'text-white/85'}`}>
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/40' : 'text-white/40'}`}>
        <span>THE국제직업전문학교</span>
        <span>SLIDE {slide.number.toString().padStart(2, '0')}</span>
      </div>
    </div>
  );
};
