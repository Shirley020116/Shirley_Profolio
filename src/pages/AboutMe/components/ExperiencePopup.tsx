import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, MapPin, ChevronLeft, ChevronRight, Briefcase, GraduationCap, Plane } from 'lucide-react';
import type { Experience } from '../types';
import { getSkillIcon } from '../data/skillIcons';

interface ExperiencePopupProps {
  experience: Experience;
  onClose: () => void;
}

export const ExperiencePopup: React.FC<ExperiencePopupProps> = ({
  experience,
  onClose,
}) => {
  const [currentProject, setCurrentProject] = useState(0);

  const handlePrevProject = () => setCurrentProject(p => Math.max(0, p - 1));
  const handleNextProject = () => setCurrentProject(p => Math.min(experience.projects.length - 1, p + 1));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* 背景 - 毛玻璃 + 漸層光暈 */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{ background: `radial-gradient(circle, ${experience.color}, transparent)` }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-20 blur-3xl"
          style={{ background: `radial-gradient(circle, ${experience.color}, transparent)` }}
        />
      </div>

      {/* Popup 主體 */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* 頂部裝飾條 */}
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, ${experience.color}, ${experience.color}44)` }}
        />

        {/* 關閉按鈕 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
          <X size={18} className="text-slate-500" />
        </button>

        {/* 內容區域 */}
        <div className="overflow-y-auto max-h-[calc(85vh-4px)]">
          <div className="p-8 md:p-10">
            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {/* 年份 */}
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ backgroundColor: `${experience.color}15`, color: experience.color }}
                >
                  {experience.year}
                </span>

                {/* 類別標籤 */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-slate-100 text-slate-600">
                  {experience.category === 'work' ? (
                    <Briefcase size={12} />
                  ) : experience.subCategory === 'exchange' ? (
                    <Plane size={12} />
                  ) : (
                    <GraduationCap size={12} />
                  )}
                  {experience.category === 'work'
                    ? 'Work'
                    : experience.subCategory === 'exchange'
                    ? 'Exchange'
                    : 'Student'}
                </span>

                <span className="text-slate-300">·</span>
                <span className="text-sm text-slate-400 flex items-center gap-1">
                  <MapPin size={12} />
                  {experience.location}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-light text-slate-900 mb-2">
                {experience.title}
              </h2>
              <p className="text-slate-500">{experience.company}</p>
            </header>

            {/* 說明區域 */}
            <section className="mb-10">
              <p className="text-slate-600 leading-relaxed">
                {experience.description}
              </p>
            </section>

            {/* 作品輪播 */}
            {experience.projects.length > 0 && (
              <section className="mb-10">
                <h3 className="text-xs tracking-widest text-slate-400 uppercase mb-4">
                  Projects
                </h3>

                <div className="relative">
                  <div className="overflow-hidden rounded-2xl bg-slate-50 border border-slate-100">
                    <motion.div
                      className="flex"
                      animate={{ x: `-${currentProject * 100}%` }}
                      transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >
                      {experience.projects.map((project, index) => (
                        <div key={index} className="w-full flex-shrink-0">
                          <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-50 relative">
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={project.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                  <div
                                    className="w-16 h-16 rounded-2xl mx-auto mb-3 opacity-20"
                                    style={{ backgroundColor: experience.color }}
                                  />
                                  <span className="text-slate-300 text-sm">Project Image</span>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="p-5">
                            <h4 className="font-medium text-slate-800 mb-1">{project.name}</h4>
                            <p className="text-sm text-slate-500">{project.description}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </div>

                  {/* 輪播控制 */}
                  {experience.projects.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevProject}
                        disabled={currentProject === 0}
                        className="absolute left-3 top-1/3 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center disabled:opacity-30 hover:scale-105 transition-transform"
                      >
                        <ChevronLeft size={18} className="text-slate-600" />
                      </button>
                      <button
                        onClick={handleNextProject}
                        disabled={currentProject === experience.projects.length - 1}
                        className="absolute right-3 top-1/3 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center disabled:opacity-30 hover:scale-105 transition-transform"
                      >
                        <ChevronRight size={18} className="text-slate-600" />
                      </button>

                      <div className="flex justify-center gap-1.5 mt-4">
                        {experience.projects.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentProject(index)}
                            className={`h-1.5 rounded-full transition-all ${
                              index === currentProject ? 'w-6' : 'w-1.5 bg-slate-200 hover:bg-slate-300'
                            }`}
                            style={{
                              backgroundColor: index === currentProject ? experience.color : undefined,
                            }}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </section>
            )}

            {/* 技能區域 */}
            <section>
              <h3 className="text-xs tracking-widest text-slate-400 uppercase mb-4">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {experience.skills.map((skill, index) => {
                  const Icon = getSkillIcon(skill);
                  return (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-full border transition-colors cursor-default"
                      style={{ borderColor: `${experience.color}33`, color: '#64748b' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = `${experience.color}15`;
                        e.currentTarget.style.color = experience.color;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#64748b';
                      }}
                    >
                      <Icon size={14} className="flex-shrink-0" />
                      {skill}
                    </motion.span>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
