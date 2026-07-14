import React from 'react';
import { instructorData } from '../../data/instructorProfile';
import { X, Award, Briefcase, GraduationCap, Compass, BookOpen, Quote } from 'lucide-react';

interface InstructorProfileProps {
  onClose: () => void;
}

export const InstructorProfileModal: React.FC<InstructorProfileProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-2xl z-50 flex justify-end select-none text-white animate-fade-in">
      <div className="w-[900px] h-full bg-graphite border-l border-white/10 flex flex-col justify-between p-16 overflow-y-auto">
        
        {/* Header Block */}
        <div className="space-y-8">
          <div className="flex justify-between items-start">
            <div>
              <span className="font-mono text-xl tracking-widest text-lime-accent uppercase font-bold">
                Detailed Resume & Philosophy
              </span>
              <h2 className="text-5xl font-black font-display tracking-tight mt-3">
                {instructorData.name} <span className="text-3xl text-white/40 font-mono font-normal ml-3">{instructorData.engName}</span>
              </h2>
              
              {/* Role Badges */}
              <div className="flex flex-wrap gap-3 mt-4">
                {instructorData.role.map((r, i) => (
                  <span key={i} className="px-4 py-1.5 bg-white/5 border border-white/10 text-white/80 font-mono text-[16px] rounded-full font-bold">
                    {r}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30 rounded-2xl transition-all duration-200"
              title="닫기 (ESC)"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          {/* Professional Summary Statement */}
          <div className="p-8 bg-white/5 border-l-4 border-lime-accent rounded-r-3xl leading-[1.6] space-y-4">
            <h4 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <Quote className="w-6 h-6 text-lime-accent fill-lime-accent" /> Professional Summary
            </h4>
            <p className="text-2xl text-white/80 font-medium">
              {instructorData.summary}
            </p>
          </div>
        </div>

        {/* Scrollable details container */}
        <div className="flex-1 my-12 space-y-12">
          
          {/* Section 1: Core Expertise */}
          <div className="space-y-6">
            <h3 className="text-3xl font-black tracking-tight flex items-center gap-3 pb-3 border-b border-white/10 text-white">
              <Award className="w-8 h-8 text-lime-accent" /> 핵심 전문 분야
            </h3>
            <ul className="grid grid-cols-1 gap-4">
              {instructorData.expertise.map((exp, idx) => (
                <li key={idx} className="flex gap-4 items-start text-2xl font-medium text-white/80">
                  <span className="text-lime-accent text-3xl font-bold">•</span>
                  <span>{exp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 2: Selected Projects */}
          <div className="space-y-8">
            <h3 className="text-3xl font-black tracking-tight flex items-center gap-3 pb-3 border-b border-white/10 text-white">
              <Briefcase className="w-8 h-8 text-blue-400" /> 대표 실무 경력 (15년+)
            </h3>
            
            {instructorData.projects.map((projGroup, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-[22px] font-mono font-bold tracking-widest text-white/50 uppercase">
                  {projGroup.category}
                </h4>
                <ul className="space-y-3 pl-2">
                  {projGroup.items.map((item, pIdx) => (
                    <li key={pIdx} className="flex gap-4 items-start text-2xl font-medium text-white/70">
                      <span className="text-blue-400 mt-1 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Section 3: Teaching Experience */}
          <div className="space-y-6">
            <h3 className="text-3xl font-black tracking-tight flex items-center gap-3 pb-3 border-b border-white/10 text-white">
              <GraduationCap className="w-8 h-8 text-violet" /> 교육 경력 및 스펙트럼
            </h3>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xl font-mono font-bold text-white/40 tracking-widest uppercase">주요 분야</h4>
                <ul className="space-y-3">
                  {instructorData.teachingExperience.field.map((f, i) => (
                    <li key={i} className="text-xl text-white/80 font-medium flex items-start gap-2">
                      <span className="text-violet mt-1 font-bold">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-xl font-mono font-bold text-white/40 tracking-widest uppercase">대상 교육기관</h4>
                <ul className="space-y-3">
                  {instructorData.teachingExperience.target.map((t, i) => (
                    <li key={i} className="text-xl text-white/80 font-medium flex items-start gap-2">
                      <span className="text-violet mt-1 font-bold">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Section 4: AI Creative Pipeline */}
          <div className="space-y-6">
            <h3 className="text-3xl font-black tracking-tight flex items-center gap-3 pb-3 border-b border-white/10 text-white">
              <Compass className="w-8 h-8 text-emerald-400" /> 생성형 AI 특화 파이프라인
            </h3>
            <ul className="space-y-4">
              {instructorData.aiEducation.map((ai, i) => (
                <li key={i} className="flex gap-4 items-start text-2xl font-medium text-white/80">
                  <span className="text-emerald-400 font-black">•</span>
                  <span>{ai}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 5: Teaching Philosophy */}
          <div className="space-y-6">
            <h3 className="text-3xl font-black tracking-tight flex items-center gap-3 pb-3 border-b border-white/10 text-white">
              <BookOpen className="w-8 h-8 text-lime-accent" /> 교육 철학
            </h3>
            <p className="text-2xl text-white/80 font-medium leading-relaxed italic">
              "{instructorData.philosophy}"
            </p>
          </div>

        </div>

        {/* Footer controls */}
        <div className="border-t border-white/10 pt-8 flex justify-between items-center text-[18px] font-mono text-white/40">
          <span>THE국제직업전문학교 공식 파트너</span>
          <span>ESC 키를 누르면 닫힙니다</span>
        </div>

      </div>
    </div>
  );
};
export default InstructorProfileModal;
