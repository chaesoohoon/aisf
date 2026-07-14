import React, { useState } from 'react';
import { Slide } from '../../types';
import { X, Search, Layers, Play } from 'lucide-react';

interface SlideOverviewProps {
  slides: Slide[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  onClose: () => void;
}

export const SlideOverview: React.FC<SlideOverviewProps> = ({
  slides,
  currentIndex,
  onNavigate,
  onClose
}) => {
  const [filterAct, setFilterAct] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Group slide indexing
  const filteredSlides = slides.filter(s => {
    const titleMatch = Array.isArray(s.title) 
      ? s.title.join(' ').toLowerCase().includes(searchQuery.toLowerCase())
      : s.title.toLowerCase().includes(searchQuery.toLowerCase());
    const subtitleMatch = s.subtitle?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    
    const matchesSearch = titleMatch || subtitleMatch;
    const matchesAct = filterAct === null ? true : s.act === filterAct;
    
    return matchesSearch && matchesAct;
  });

  return (
    <div className="fixed inset-0 bg-graphite/95 backdrop-blur-xl z-50 p-16 select-none flex flex-col justify-between text-white animate-fade-in">
      
      {/* Header section */}
      <div className="flex justify-between items-center border-b border-white/10 pb-8">
        <div className="flex items-center gap-6">
          <div className="p-4 bg-lime-accent/10 rounded-2xl border border-lime-accent/20">
            <Layers className="w-10 h-10 text-lime-accent" />
          </div>
          <div>
            <h2 className="text-4xl font-black font-display tracking-tight">전체 슬라이드 색인</h2>
            <p className="text-xl text-white/50 tracking-wider uppercase font-mono mt-1">Presentation Overview Matrix</p>
          </div>
        </div>

        {/* Search input */}
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="w-6 h-6 absolute left-5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="슬라이드 제목 검색..."
              className="bg-white/5 border border-white/10 hover:border-white/20 focus:border-lime-accent/50 focus:bg-white/10 text-2xl px-12 py-3.5 pl-14 rounded-2xl outline-none transition-all duration-200 w-[400px]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30 rounded-2xl transition-all duration-200"
            title="닫기 (ESC)"
          >
            <X className="w-8 h-8" />
          </button>
        </div>
      </div>

      {/* Categories / Acts Filter Row */}
      <div className="flex justify-start items-center gap-4 my-8">
        <span className="font-mono text-xl tracking-wider text-white/40 uppercase mr-4">Filter Act:</span>
        <button
          onClick={() => setFilterAct(null)}
          className={`px-6 py-2.5 rounded-full text-xl font-bold border transition-all duration-200 ${
            filterAct === null
              ? 'bg-white text-graphite border-white'
              : 'border-white/10 hover:border-white/40 text-white/80'
          }`}
        >
          ALL DECK ({slides.length})
        </button>
        
        <button
          onClick={() => setFilterAct(1)}
          className={`px-6 py-2.5 rounded-full text-xl font-bold border transition-all duration-200 ${
            filterAct === 1
              ? 'bg-lime-accent text-black border-lime-accent shadow-lg shadow-lime-accent/15'
              : 'border-white/10 hover:border-lime-accent/30 hover:text-lime-accent'
          }`}
        >
          1막. 시작과 공감
        </button>

        <button
          onClick={() => setFilterAct(2)}
          className={`px-6 py-2.5 rounded-full text-xl font-bold border transition-all duration-200 ${
            filterAct === 2
              ? 'bg-blue-400 text-black border-blue-400 shadow-lg shadow-blue-400/15'
              : 'border-white/10 hover:border-blue-400/30 hover:text-blue-400'
          }`}
        >
          2막. 성장 과정
        </button>

        <button
          onClick={() => setFilterAct(3)}
          className={`px-6 py-2.5 rounded-full text-xl font-bold border transition-all duration-200 ${
            filterAct === 3
              ? 'bg-violet text-white border-violet shadow-lg shadow-violet/15'
              : 'border-white/10 hover:border-violet/30 hover:text-violet'
          }`}
        >
          3막. 제작과 성과
        </button>

        <button
          onClick={() => setFilterAct(4)}
          className={`px-6 py-2.5 rounded-full text-xl font-bold border transition-all duration-200 ${
            filterAct === 4
              ? 'bg-emerald-400 text-black border-emerald-400 shadow-lg shadow-emerald-400/15'
              : 'border-white/10 hover:border-emerald-400/30 hover:text-emerald-400'
          }`}
        >
          4막. 신뢰와 출발
        </button>
      </div>

      {/* Grid of Slides Indexing */}
      <div className="flex-1 overflow-y-auto pr-2 mb-8">
        {filteredSlides.length === 0 ? (
          <div className="h-full flex flex-col justify-center items-center text-center py-20 space-y-4">
            <span className="font-mono text-5xl opacity-30">🔍</span>
            <p className="text-3xl font-bold text-white/50">검색 조건에 일치하는 슬라이드가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-1">
            {filteredSlides.map((slide) => {
              const isActive = slide.number - 1 === currentIndex;
              
              // Get style variables based on layout bgType
              let layoutBadgeColor = "text-lime-accent bg-lime-accent/10";
              if (slide.act === 2) layoutBadgeColor = "text-blue-400 bg-blue-400/10";
              else if (slide.act === 3) layoutBadgeColor = "text-violet bg-violet/10";
              else if (slide.act === 4) layoutBadgeColor = "text-emerald-400 bg-emerald-400/10";

              let cardBg = "bg-white/5 hover:bg-white/10 hover:border-white/20";
              if (isActive) cardBg = "bg-white/10 border-lime-accent/50 shadow-2xl";

              return (
                <button
                  key={slide.id}
                  onClick={() => {
                    onNavigate(slide.number - 1);
                    onClose();
                  }}
                  className={`p-6 rounded-3xl border border-white/10 flex flex-col justify-between text-left h-[180px] transition-all duration-150 ${cardBg}`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span className="font-mono text-2xl font-black text-white/40">
                      {slide.number.toString().padStart(2, '0')}
                    </span>
                    <span className={`font-mono text-sm tracking-wider uppercase px-2.5 py-1 rounded-md font-bold ${layoutBadgeColor}`}>
                      {slide.layout}
                    </span>
                  </div>

                  <div className="space-y-2 mt-4">
                    <h4 className="text-[22px] font-bold line-clamp-1 leading-snug">
                      {Array.isArray(slide.title) ? slide.title.join(' ') : slide.title}
                    </h4>
                    {slide.subtitle && (
                      <p className="text-[16px] text-white/40 line-clamp-1 font-medium">
                        {slide.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-between items-center text-xs font-mono text-white/30 border-t border-white/5 pt-3 mt-3">
                    <span>Act {slide.act}</span>
                    {isActive && (
                      <span className="flex items-center gap-1 text-lime-accent text-sm font-bold">
                        <Play className="w-3.5 h-3.5 fill-current" /> ACTIVE
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Info bar */}
      <div className="border-t border-white/10 pt-6 flex justify-between items-center text-xl font-mono text-white/40">
        <span>THE국제직업전문학교 • AI CONTENT CREATOR</span>
        <span>ESC를 누르거나 우측 상단 X 버튼으로 닫습니다</span>
      </div>
    </div>
  );
};
export default SlideOverview;
