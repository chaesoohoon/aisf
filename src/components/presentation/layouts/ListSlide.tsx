import React from 'react';
import { motion } from 'motion/react';
import { Slide } from '../../../types';
import { Sparkles, Layers, Image, Film, FileText } from 'lucide-react';

interface ListSlideProps {
  slide: Slide;
}

export const ListSlide: React.FC<ListSlideProps> = ({ slide }) => {
  const isLight = slide.bgType === 'ivory' || slide.bgType === 'white';
  const hasImage = !!slide.imagePlaceholder;

  // Render a beautiful, bespoke mockup graphic for tool slides instead of stock photos
  const renderBespokePlaceholder = () => {
    if (!slide.imagePlaceholder) return null;
    const { title, type } = slide.imagePlaceholder;

    let icon = <Layers className="w-16 h-16 text-white/40" />;
    let accentBg = "bg-cobalt";
    let pattern = null;

    if (type === 'brand') {
      icon = <Sparkles className="w-20 h-20 text-lime-accent" />;
      accentBg = "bg-violet";
      pattern = (
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-circle" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="currentColor" className="text-white" />
              <line x1="0" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="0.5" className="text-white/40" />
              <line x1="20" y1="0" x2="20" y2="40" stroke="currentColor" strokeWidth="0.5" className="text-white/40" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-circle)" />
        </svg>
      );
    } else if (type === 'editor') {
      icon = <Image className="w-20 h-20 text-blue-400" />;
      accentBg = "bg-graphite";
      pattern = (
        <div className="absolute inset-10 border-2 border-dashed border-white/20 flex flex-col justify-between p-6">
          <div className="flex justify-between font-mono text-xl text-white/50">
            <span>[X: 1920 Y: 1080]</span>
            <span>ZOOM: 100%</span>
          </div>
          <div className="flex justify-center items-center">
            <span className="font-display font-black text-white/20 text-7xl tracking-widest">POSTER FRAME</span>
          </div>
          <div className="flex justify-between font-mono text-xl text-white/50">
            <span>LAYERS: ACTIVE</span>
            <span>COLOR: RGB/8</span>
          </div>
        </div>
      );
    } else if (type === 'video') {
      icon = <Film className="w-20 h-20 text-red-400" />;
      accentBg = "bg-gray-950";
      pattern = (
        <div className="absolute bottom-4 left-4 right-4 h-48 bg-black/40 border border-white/10 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex justify-between font-mono text-[16px] text-white/40 border-b border-white/10 pb-2">
            <span>TIMELINE: MAIN_STORY_SEQUENCE</span>
            <span>00:01:24:12</span>
          </div>
          <div className="grid grid-rows-3 gap-2 py-2">
            <div className="bg-lime-accent/20 border-l-4 border-lime-accent h-6 rounded-r flex items-center px-2 font-mono text-xs text-lime-accent">V1: MAIN_AI_SCENE.mp4</div>
            <div className="bg-violet/20 border-l-4 border-violet h-6 rounded-r flex items-center px-2 font-mono text-xs text-violet">A1: SUNO_BG_TRACK.wav</div>
            <div className="bg-blue-500/20 border-l-4 border-blue-500 h-6 rounded-r flex items-center px-2 font-mono text-xs text-blue-400">A2: CLOVA_VOICE_NARR.wav</div>
          </div>
        </div>
      );
    } else if (type === 'web') {
      icon = <FileText className="w-20 h-20 text-emerald-400" />;
      accentBg = "bg-slate-900";
      pattern = (
        <div className="absolute inset-8 border border-white/10 rounded-2xl bg-black/30 p-6 flex flex-col justify-between">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="font-mono text-lg text-white/40 ml-4">https://ai-portfolio.vercel.app</span>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center text-center py-4">
            <div className="h-4 w-48 bg-white/20 rounded-full mb-3" />
            <div className="h-3 w-80 bg-white/10 rounded-full mb-6" />
            <div className="grid grid-cols-3 gap-4 w-full px-4">
              <div className="h-20 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center font-mono text-sm text-white/30">IMAGE</div>
              <div className="h-20 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center font-mono text-sm text-white/30">BOOK</div>
              <div className="h-20 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center font-mono text-sm text-white/30">VIDEO</div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`relative h-[650px] w-full rounded-4xl ${accentBg} overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-between p-12`}>
        {pattern}
        
        {/* Top details */}
        <div className="z-10 flex justify-between items-start">
          <span className="font-mono text-lg tracking-widest text-white/40 uppercase">Interactive Mock Frame</span>
          <div className="bg-white/10 backdrop-blur-md text-[18px] font-mono px-4 py-1.5 rounded-full text-white/80 border border-white/10">
            PROJ - 0{slide.number % 10 || 1}
          </div>
        </div>

        {/* Center label */}
        <div className="z-10 flex flex-col items-center justify-center space-y-4 text-center my-auto">
          <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
            {icon}
          </div>
          <p className="text-[32px] font-black tracking-tight text-white">{title}</p>
          <p className="text-[20px] font-mono tracking-widest text-white/40 uppercase">Output Prototype Layout</p>
        </div>

        {/* Bottom indicator */}
        <div className="z-10 flex justify-between items-center text-xl font-mono text-white/30 border-t border-white/5 pt-6">
          <span>SOURCE FILE AVAILABLE</span>
          <span>READY TO RELEASE</span>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-24 select-none relative overflow-hidden">
      {/* Slide Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-4">
          <span className={`font-mono text-2xl tracking-widest font-semibold block ${
            isLight ? 'text-cobalt' : 'text-lime-accent'
          }`}>
            {slide.badge || slide.actTitle}
          </span>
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
          {slide.subtitle && (
            <p className={`text-[32px] font-medium tracking-tight ${
              isLight ? 'text-gray-500' : 'text-white/80'
            }`}>
              {slide.subtitle}
            </p>
          )}
        </div>
        <div className={`font-mono text-2xl ${isLight ? 'text-gray-950/40' : 'text-white/40'}`}>
          SLIDE {slide.number.toString().padStart(2, '0')}
        </div>
      </div>

      {/* Slide Content Split or Full width list */}
      <div className={`my-auto grid ${hasImage ? 'grid-cols-12 gap-16' : 'grid-cols-1 gap-12'} items-center`}>
        {/* Left / Main text block */}
        <div className={hasImage ? 'col-span-7 space-y-10' : 'max-w-[1400px] space-y-10'}>
          <div className="space-y-8">
            {slide.listItems?.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
                className="flex items-start gap-8"
              >
                {/* Custom Big Bullet Line */}
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-mono font-bold text-[22px] border ${
                    isLight 
                      ? 'bg-gray-100 text-gray-800 border-gray-200' 
                      : 'bg-white/10 text-lime-accent border-white/20'
                  }`}>
                    {idx + 1}
                  </div>
                  {idx < (slide.listItems?.length || 0) - 1 && (
                    <div className="w-1 h-14 bg-current opacity-10 my-1" />
                  )}
                </div>

                <div className="space-y-2 flex-1">
                  <h4 className={`text-[32px] font-black tracking-tight ${
                    isLight ? 'text-gray-900' : 'text-white'
                  }`}>
                    {item.title}
                  </h4>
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
        </div>

        {/* Right bespoke graphical mockup container */}
        {hasImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="col-span-5"
          >
            {renderBespokePlaceholder()}
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className={`flex justify-between items-center text-2xl font-mono ${isLight ? 'text-gray-950/50' : 'text-white/40'}`}>
        <span>THE국제직업전문학교</span>
        <span className="uppercase tracking-widest">{slide.actTitle}</span>
      </div>
    </div>
  );
};
