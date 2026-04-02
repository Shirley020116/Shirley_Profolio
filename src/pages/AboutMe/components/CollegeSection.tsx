import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, ChevronLeft, ChevronRight, MapPin, Plane } from 'lucide-react';
import type { Experience } from '../types';
import { getSkillIcon } from '../data/skillIcons';

interface CollegeSectionProps {
  experiences: Experience[];
  onSelect: (exp: Experience) => void;
  avatarUrl?: string; // 可選的頭像 URL
}

export const CollegeSection: React.FC<CollegeSectionProps> = ({
  experiences,
  onSelect,
  avatarUrl,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  const handlePrev = () => setCurrentIndex(i => Math.max(0, i - 1));
  const handleNext = () => setCurrentIndex(i => Math.min(experiences.length - 1, i + 1));

  const currentExp = experiences[currentIndex];

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity }}
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* 背景裝飾 */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-emerald-50/30 to-slate-50" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-radial from-emerald-100/40 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-gradient-radial from-amber-100/30 to-transparent rounded-full blur-3xl" />

      {/* 區塊標題 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-center mb-16"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/60 backdrop-blur-sm border border-white/50 shadow-sm mb-6">
          <GraduationCap size={20} className="text-emerald-500" />
          <span className="text-sm font-medium text-slate-600 tracking-wider">COLLEGE</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extralight text-slate-800">
          Education & Growth
        </h2>
      </motion.div>

      {/* 主要內容區 */}
      <motion.div
        style={{ y }}
        className="relative z-10 max-w-7xl mx-auto px-8 md:px-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* 左側 - 頭像/圖示 */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", damping: 20 }}
              className="relative"
            >
              {/* 頭像容器 */}
              <div className="relative w-48 h-48 md:w-64 md:h-64">
                {/* 背景光環 */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-200/50"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-full border border-dashed border-amber-200/50"
                />

                {/* 頭像或預設圖示 */}
                <div className="absolute inset-8 rounded-full bg-gradient-to-br from-emerald-100 to-amber-50 border-4 border-white shadow-xl overflow-hidden flex items-center justify-center">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <GraduationCap size={48} className="text-emerald-400" />
                  )}
                </div>

                {/* 裝飾小點 */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-2 left-1/2 w-3 h-3 rounded-full bg-emerald-300"
                />
                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-2 right-8 w-2 h-2 rounded-full bg-amber-300"
                />
              </div>

              {/* 指示文字 */}
              <p className="text-center mt-6 text-sm text-slate-400">
                {currentIndex + 1} / {experiences.length}
              </p>
            </motion.div>
          </div>

          {/* 右側 - 經歷滑動卡片 */}
          <div className="lg:col-span-8">
            <div className="relative">
              {/* 卡片容器 */}
              <div className="overflow-hidden rounded-3xl">
                <motion.div
                  className="flex"
                  animate={{ x: `-${currentIndex * 100}%` }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                >
                  {experiences.map((exp, index) => (
                    <div
                      key={exp.id}
                      className="w-full flex-shrink-0 p-1"
                    >
                      <motion.div
                        className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-slate-100 cursor-pointer group"
                        onClick={() => onSelect(exp)}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* 頂部標籤 */}
                        <div className="flex items-center gap-3 mb-6">
                          <span
                            className="px-4 py-1.5 rounded-full text-sm font-medium"
                            style={{ backgroundColor: `${exp.color}15`, color: exp.color }}
                          >
                            {exp.year}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-slate-100 text-slate-500">
                            {exp.subCategory === 'exchange' ? (
                              <>
                                <Plane size={12} />
                                Exchange
                              </>
                            ) : (
                              <>
                                <GraduationCap size={12} />
                                Student
                              </>
                            )}
                          </span>
                        </div>

                        {/* 標題 */}
                        <h3 className="text-2xl md:text-3xl font-light text-slate-800 mb-2 group-hover:text-slate-900 transition-colors">
                          {exp.title}
                        </h3>

                        {/* 學校 & 地點 */}
                        <div className="flex items-center gap-3 text-slate-400 mb-6">
                          <span>{exp.company}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-300" />
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {exp.location}
                          </span>
                        </div>

                        {/* 描述 */}
                        <p className="text-slate-500 leading-relaxed mb-8 line-clamp-2">
                          {exp.summary}
                        </p>

                        {/* 技能 */}
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.slice(0, 4).map(skill => {
                            const Icon = getSkillIcon(skill);
                            return (
                              <span
                                key={skill}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-slate-50 text-slate-500 border border-slate-100"
                              >
                                <Icon size={12} />
                                {skill}
                              </span>
                            );
                          })}
                          {exp.skills.length > 4 && (
                            <span className="px-3 py-1.5 text-xs text-slate-400">
                              +{exp.skills.length - 4}
                            </span>
                          )}
                        </div>

                        {/* 查看更多提示 */}
                        <div className="mt-6 pt-6 border-t border-slate-100">
                          <span className="text-sm text-slate-400 group-hover:text-emerald-500 transition-colors">
                            Click to view details →
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* 左右箭頭 */}
              {experiences.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center disabled:opacity-30 hover:scale-105 transition-transform z-10"
                  >
                    <ChevronLeft size={20} className="text-slate-600" />
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={currentIndex === experiences.length - 1}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-white shadow-lg border border-slate-100 flex items-center justify-center disabled:opacity-30 hover:scale-105 transition-transform z-10"
                  >
                    <ChevronRight size={20} className="text-slate-600" />
                  </button>
                </>
              )}

              {/* 底部指示器 */}
              {experiences.length > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                  {experiences.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentIndex
                          ? 'w-8 bg-emerald-400'
                          : 'w-2 bg-slate-200 hover:bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};
