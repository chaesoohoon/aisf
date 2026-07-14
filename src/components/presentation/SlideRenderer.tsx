import React from 'react';
import { Slide } from '../../types';
import { CoverSlide } from './layouts/CoverSlide';
import { StatementSlide } from './layouts/StatementSlide';
import { SplitSlide } from './layouts/SplitSlide';
import { ListSlide } from './layouts/ListSlide';
import { ProcessSlide } from './layouts/ProcessSlide';
import { GridSlide } from './layouts/GridSlide';
import { ProfileSlide } from './layouts/ProfileSlide';
import { ClosingSlide } from './layouts/ClosingSlide';

interface SlideRendererProps {
  slide: Slide;
  onStart: () => void;
  onReset: () => void;
  onOpenOverview: () => void;
  onStartCourse: () => void;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  onStart,
  onReset,
  onOpenOverview,
  onStartCourse
}) => {
  switch (slide.layout) {
    case 'cover':
      return <CoverSlide slide={slide} onStart={onStart} />;
      
    case 'statement':
      return <StatementSlide slide={slide} />;
      
    case 'split':
      return <SplitSlide slide={slide} />;
      
    case 'list':
      return <ListSlide slide={slide} />;
      
    case 'process':
      return <ProcessSlide slide={slide} />;
      
    case 'grid':
      return <GridSlide slide={slide} />;
      
    case 'profile':
      return <ProfileSlide slide={slide} />;
      
    case 'closing':
      return (
        <ClosingSlide
          slide={slide}
          onReset={onReset}
          onOpenOverview={onOpenOverview}
          onStartCourse={onStartCourse}
        />
      );

    default:
      // Fallback in case of unmatched layouts
      return <ListSlide slide={slide} />;
  }
};
export default SlideRenderer;
