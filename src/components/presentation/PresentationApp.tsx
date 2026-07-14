import React, { useState, useEffect, useRef } from 'react';
import { slidesData } from '../../data/presentationSlides';
import { PresentationControls } from './PresentationControls';
import { SlideOverview } from './SlideOverview';
import { InstructorProfileModal } from './InstructorProfile';
import { SlideRenderer } from './SlideRenderer';
import { HelpCircle } from 'lucide-react';

export const PresentationApp: React.FC = () => {
  // Navigation State
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  
  // UI states
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isControlsVisible, setIsControlsVisible] = useState(true);

  // Layout Scaling Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const mouseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 1. Scale canvas to fit viewport perfectly at 1920x1080 (16:9)
  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current || !canvasRef.current) return;
      
      const containerWidth = containerRef.current.clientWidth;
      const containerHeight = containerRef.current.clientHeight;

      const baseWidth = 1920;
      const baseHeight = 1080;

      const scaleX = containerWidth / baseWidth;
      const scaleY = containerHeight / baseHeight;
      const scale = Math.min(scaleX, scaleY);

      // Apply style transform
      canvasRef.current.style.transform = `scale(${scale})`;
      
      // Center the scaled canvas
      const leftOffset = (containerWidth - baseWidth * scale) / 2;
      const topOffset = (containerHeight - baseHeight * scale) / 2;
      canvasRef.current.style.left = `${leftOffset}px`;
      canvasRef.current.style.top = `${topOffset}px`;
    };

    window.addEventListener('resize', handleResize);
    // Initial scaling
    setTimeout(handleResize, 100);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 2. Hash Location Syncing (새로고침 시 복원 및 현재 슬라이드 저장)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#slide-')) {
      const slideNum = parseInt(hash.replace('#slide-', ''), 10);
      if (!isNaN(slideNum) && slideNum >= 1 && slideNum <= slidesData.length) {
        setCurrentIndex(slideNum - 1);
      }
    }
  }, []);

  useEffect(() => {
    // Save current slide to URL hash
    window.location.hash = `slide-${currentIndex + 1}`;
  }, [currentIndex]);

  // 3. Navigation handlers
  const handleNext = () => {
    if (currentIndex < slidesData.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNavigate = (index: number) => {
    if (index >= 0 && index < slidesData.length) {
      setCurrentIndex(index);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
  };

  // 4. Keyboard Shortcuts mapping (Rule 9)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid firing hotkeys when search input is focused
      if (document.activeElement?.tagName === 'INPUT') return;

      switch (e.key) {
        case 'ArrowRight':
        case ' ':
        case 'Enter':
          e.preventDefault();
          handleNext();
          break;
        case 'ArrowLeft':
        case 'Backspace':
          e.preventDefault();
          handlePrev();
          break;
        case 'Home':
          e.preventDefault();
          handleReset();
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          handleToggleFullscreen();
          break;
        case 'o':
        case 'O':
          e.preventDefault();
          setIsOverviewOpen((prev) => !prev);
          break;
        case 'i':
        case 'I':
          e.preventDefault();
          setIsProfileOpen((prev) => !prev);
          break;
        case 'Escape':
          e.preventDefault();
          setIsOverviewOpen(false);
          setIsProfileOpen(false);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  // 5. Inactivity detection for Auto-Hiding controls (Rule 9)
  const resetMouseTimer = () => {
    setIsControlsVisible(true);
    
    if (mouseTimerRef.current) {
      clearTimeout(mouseTimerRef.current);
    }

    mouseTimerRef.current = setTimeout(() => {
      // Only auto-hide if overview and profile are closed
      if (!isOverviewOpen && !isProfileOpen && currentIndex !== 0) {
        setIsControlsVisible(false);
      }
    }, 2500);
  };

  useEffect(() => {
    window.addEventListener('mousemove', resetMouseTimer);
    resetMouseTimer();

    return () => {
      window.removeEventListener('mousemove', resetMouseTimer);
      if (mouseTimerRef.current) clearTimeout(mouseTimerRef.current);
    };
  }, [isOverviewOpen, isProfileOpen, currentIndex]);

  // 6. Fullscreen Handler
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document.exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Determine current slide background colors
  const activeSlide = slidesData[currentIndex];
  let bgClass = 'bg-graphite text-white';
  if (activeSlide.bgType === 'navy') bgClass = 'bg-navy text-white';
  else if (activeSlide.bgType === 'ivory') bgClass = 'bg-ivory text-gray-900';
  else if (activeSlide.bgType === 'white') bgClass = 'bg-white text-gray-950';

  return (
    <div 
      ref={containerRef} 
      className="relative w-screen h-screen bg-black overflow-hidden select-none"
    >
      {/* 16:9 Presentation Stage Wrapper */}
      <div 
        ref={canvasRef} 
        className={`presentation-canvas absolute transition-colors duration-500 shadow-2xl ${bgClass}`}
      >
        {/* Professional Polish Design Accents */}
        <div className="grid-overlay-layer" />
        <div className="radial-glow-layer" />

        <SlideRenderer
          slide={activeSlide}
          onStart={handleNext}
          onReset={handleReset}
          onOpenOverview={() => setIsOverviewOpen(true)}
          onStartCourse={() => setCurrentIndex(1)}
        />

        {/* Sleek Progress Bar locked to the bottom of the Canvas */}
        <div className="absolute bottom-0 left-0 right-0 h-[8px] bg-white/5 z-40 overflow-hidden">
          <div 
            className={`h-full transition-all duration-300 ${
              activeSlide.act === 1 
                ? 'bg-lime-accent shadow-[0_0_15px_#10B981]' 
                : activeSlide.act === 2 
                  ? 'bg-blue-400 shadow-[0_0_15px_#60A5FA]' 
                  : activeSlide.act === 3 
                    ? 'bg-violet shadow-[0_0_15px_#6366F1]' 
                    : 'bg-emerald-400 shadow-[0_0_15px_#34D399]'
            }`}
            style={{ width: `${((currentIndex + 1) / slidesData.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Floating Header Tag (Fades out when controls hide) */}
      <div 
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 pointer-events-none ${
          isControlsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="bg-black/50 backdrop-blur-md px-6 py-2 border border-white/5 rounded-full flex items-center gap-3">
          <span className="font-mono text-[14px] font-bold text-lime-accent tracking-widest uppercase">
            {activeSlide.actTitle}
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <span className="font-sans text-[14px] text-white/50 font-bold">
            {currentIndex + 1} / {slidesData.length}
          </span>
        </div>
      </div>

      {/* Bottom Floating Compact Master Panel (Autohides gracefully) */}
      <div 
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          isControlsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <PresentationControls
          slides={slidesData}
          currentIndex={currentIndex}
          onPrev={handlePrev}
          onNext={handleNext}
          onNavigate={handleNavigate}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onOpenOverview={() => setIsOverviewOpen(true)}
          onOpenProfile={() => setIsProfileOpen(true)}
          onReset={handleReset}
        />
      </div>

      {/* Slide Index Overview Matrix Overlay Modal */}
      {isOverviewOpen && (
        <SlideOverview
          slides={slidesData}
          currentIndex={currentIndex}
          onNavigate={handleNavigate}
          onClose={() => setIsOverviewOpen(false)}
        />
      )}

      {/* Instructor Detailed Profile Side-Drawer Modal */}
      {isProfileOpen && (
        <InstructorProfileModal
          onClose={() => setIsProfileOpen(false)}
        />
      )}

      {/* Quick wake trigger overlay on mouse hover near bottom/top margins */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-24 z-30 pointer-events-none" 
        onMouseEnter={() => setIsControlsVisible(true)}
      />
      <div 
        className="absolute top-0 left-0 right-0 h-24 z-30 pointer-events-none" 
        onMouseEnter={() => setIsControlsVisible(true)}
      />
    </div>
  );
};
export default PresentationApp;
