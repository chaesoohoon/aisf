export interface Slide {
  id: string;
  number: number;
  act: 1 | 2 | 3 | 4;
  actTitle: string;
  layout: 'cover' | 'statement' | 'split' | 'list' | 'process' | 'grid' | 'profile' | 'closing';
  bgType: 'graphite' | 'navy' | 'ivory' | 'white';
  title: string | string[];
  subtitle?: string;
  badge?: string;
  highlightText?: string;
  highlightSub?: string;
  listItems?: {
    title: string;
    description?: string;
    highlight?: boolean;
    number?: string;
  }[];
  beforeAfter?: {
    beforeTitle: string;
    beforeItems: string[];
    afterTitle: string;
    afterItems: string[];
  };
  processSteps?: {
    label: string;
    description?: string;
    active?: boolean;
  }[];
  gridItems?: {
    title: string;
    description: string;
    tag?: string;
    number?: string;
    isLarge?: boolean;
  }[];
  imagePlaceholder?: {
    title: string;
    aspect?: '16:9' | '4:3' | '1:1';
    type?: 'brand' | 'editor' | 'video' | 'web';
  };
}

export interface InstructorProfile {
  name: string;
  engName: string;
  role: string[];
  summary: string;
  expertise: string[];
  projects: {
    category: string;
    items: string[];
  }[];
  teachingExperience: {
    field: string[];
    target: string[];
  };
  aiEducation: string[];
  philosophy: string;
}
