import React, { useState } from 'react';
import { Slide } from '../../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize, 
  Minimize, 
  LayoutGrid, 
  User, 
  Keyboard, 
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import siteConfig from '../../data/siteConfig';

interface PresentationControlsProps {
  slides: Slide[];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onNavigate: (index: number) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenOverview: () => void;
  onOpenProfile: () => void;
  onReset: () => void;
}

export const PresentationControls: React.FC<PresentationControlsProps> = ({
  slides,
  currentIndex,
  onPrev,
  onNext,
  onNavigate,
  isFullscreen,
  onToggleFullscreen,
  onOpenOverview,
  onOpenProfile,
  onReset
}) => {
  const [showShortcuts, setShowShortcuts] = useState(false);
  const activeSlide = slides[currentIndex];

  // Real-time readability checker
  const getReadabilityReport = (slide: Slide) => {
    const issues: string[] = [];
    
    if (slide.listItems && slide.listItems.length > 4) {
      issues.push('목록 항목이 4개를 초과했습니다 (최대 4개 제한)');
    }
    
    const titleLines = Array.isArray(slide.title) ? slide.title.length : 1;
    const listLines = slide.listItems ? slide.listItems.length * 2 : 0;
    const processLines = slide.processSteps ? 1 : 0;
    const beforeAfterLines = slide.beforeAfter ? 6 : 0;
    const totalEstLines = titleLines + listLines + processLines + beforeAfterLines;
    
    if (totalEstLines > 7) {
      issues.push('슬라이드 예상 줄 수가 7줄을 초과했습니다 (최대 7줄 제한)');
    }

    return {
      passed: issues.length === 0,
      issues
    };
  };

  const report = getReadabilityReport(activeSlide);

  return (
    <div className="flex items-center gap-3 bg-black/85 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-2.5 shadow-2xl relative select-none">
      
      {/* Slide Navigation Area */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="p-1.5 hover:bg-white/10 disabled:opacity-20 rounded-lg text-white/80 hover:text-white transition-colors"
          title="이전 슬라이드 (←)"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <span className="font-mono text-[14px] font-bold text-white/90 min-w-[56px] text-center">
          {(currentIndex + 1).toString().padStart(2, '0')} <span className="text-white/40">/</span> {slides.length.toString().padStart(2, '0')}
        </span>

        <button
          onClick={onNext}
          disabled={currentIndex === slides.length - 1}
          className="p-1.5 hover:bg-white/10 disabled:opacity-20 rounded-lg text-white/80 hover:text-white transition-colors"
          title="다음 슬라이드 (Space / →)"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="w-px h-4 bg-white/10" />

      {/* Readability Indicator Badge */}
      <div className="relative group cursor-help">
        {report.passed ? (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-sans text-[11px] font-bold text-emerald-400 uppercase tracking-wider">PASS</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="font-sans text-[11px] font-bold text-amber-400 uppercase tracking-wider">CHECK</span>
          </div>
        )}

        {/* Dynamic readability issue list tooltip */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[280px] bg-neutral-900 border border-white/10 rounded-xl p-4 shadow-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 z-50 text-[12px] space-y-2">
          <p className="font-bold border-b border-white/5 pb-1 text-white">가독성 자가검사 시스템</p>
          {report.passed ? (
            <p className="text-emerald-400 font-medium">모든 가독성 기준을 충족합니다. (줄 수 및 항목 제약 통과)</p>
          ) : (
            <ul className="list-disc pl-4 text-amber-300 space-y-1">
              {report.issues.map((issue, idx) => (
                <li key={idx}>{issue}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="w-px h-4 bg-white/10" />

      {/* Utility Action Icons */}
      <div className="flex items-center gap-1">
        {/* Reset button */}
        <button
          onClick={onReset}
          className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
          title="처음으로 이동 (Home)"
        >
          <RefreshCw className="w-4.5 h-4.5" />
        </button>

        {/* Keyboard Shortcuts toggler */}
        <div className="relative">
          <button
            onClick={() => setShowShortcuts(!showShortcuts)}
            className={`p-1.5 rounded-lg transition-colors flex items-center gap-1 ${
              showShortcuts ? 'bg-lime-accent text-black font-bold' : 'text-white/60 hover:bg-white/10 hover:text-white'
            }`}
            title="단축키 안내"
          >
            <Keyboard className="w-4.5 h-4.5" />
          </button>

          {/* Shortcuts Panel */}
          {showShortcuts && (
            <div className="absolute bottom-12 right-0 w-[300px] bg-neutral-950 border border-white/10 rounded-xl p-5 shadow-2xl z-50 space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="font-display font-black text-lg text-white tracking-tight">단축키 안내</span>
                <HelpCircle className="w-4 h-4 text-lime-accent" />
              </div>
              <div className="space-y-2 font-mono text-[12px]">
                {siteConfig.keyboards.map((kb, idx) => (
                  <div key={idx} className="flex justify-between items-center py-0.5">
                    <span className="text-white/40">{kb.desc}</span>
                    <span className="bg-white/10 px-1.5 py-0.5 rounded text-white font-bold border border-white/5">{kb.key}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Index grid toggler */}
        <button
          onClick={onOpenOverview}
          className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
          title="전체 슬라이드 색인 (O)"
        >
          <LayoutGrid className="w-4.5 h-4.5" />
        </button>

        {/* Instructor Profile */}
        <button
          onClick={onOpenProfile}
          className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
          title="강사 프로필 (I)"
        >
          <User className="w-4.5 h-4.5" />
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={onToggleFullscreen}
          className="p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
          title="전체 화면 (F)"
        >
          {isFullscreen ? <Minimize className="w-4.5 h-4.5" /> : <Maximize className="w-4.5 h-4.5" />}
        </button>
      </div>

    </div>
  );
};
export default PresentationControls;
