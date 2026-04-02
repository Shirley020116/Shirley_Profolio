import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { MapPin, Briefcase, GraduationCap, Plane } from 'lucide-react';
import type { Experience } from '../types';
import { categoryConfig } from '../types';
import { getSkillIcon } from '../data/skillIcons';

interface ExperienceSectionProps {
  experience: Experience;
  index: number;
  onSelect: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experience,
  index,
  onSelect,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-40%" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const isEven = index % 2 === 0;

  return (
    <motion.section
      ref={ref}
      className="relative min-h-screen flex items-center py-20"
      style={{ opacity }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full">
        <div className="grid grid-cols-12 gap-8 items-center">
          {/* 照片區域 */}
          <motion.div
            style={{ y, scale }}
            className={`col-span-12 md:col-span-5 ${isEven ? '' : 'md:col-start-8'}`}
          >
            <motion.div
              className="relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer group"
              onClick={onSelect}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {/* 圖片或佔位 */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-100"
                style={{
                  backgroundImage: experience.image ? `url(${experience.image})` : undefined,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

              {/* Hover 遮罩 */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"
                initial={{ opacity: 0.3 }}
                whileHover={{ opacity: 1 }}
              />

              {/* Hover 文字 */}
              <motion.div
                className="absolute inset-0 flex flex-col justify-end p-8"
                initial={{ opacity: 0.5 }}
                whileHover={{ opacity: 1 }}
              >
                <motion.span
                  className="text-white/90 text-sm tracking-widest"
                  initial={{ y: 10, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                >
                  VIEW DETAILS →
                </motion.span>
              </motion.div>

              {/* 年份 & 類別標籤 */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <div
                  className="px-4 py-2 rounded-full backdrop-blur-md border border-white/20"
                  style={{ backgroundColor: `${experience.color}44` }}
                >
                  <span className="text-white text-sm font-medium">{experience.year}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md bg-black/30 border border-white/10">
                  {experience.category === 'work' ? (
                    <Briefcase size={12} className="text-white/80" />
                  ) : experience.subCategory === 'exchange' ? (
                    <Plane size={12} className="text-white/80" />
                  ) : (
                    <GraduationCap size={12} className="text-white/80" />
                  )}
                  <span className="text-white/80 text-xs">
                    {experience.category === 'work'
                      ? 'Work'
                      : experience.subCategory === 'exchange'
                      ? 'Exchange'
                      : 'Student'}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* 文字內容 */}
          <motion.div
            className={`col-span-12 md:col-span-6 ${isEven ? 'md:col-start-7' : 'md:col-start-1 md:row-start-1'}`}
            style={{ y: textY }}
          >
            <motion.div
              initial={{ opacity: 0, x: isEven ? 50 : -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* 序號 */}
              <span
                className="text-[120px] md:text-[180px] font-extralight leading-none"
                style={{ color: `${experience.color}22` }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* 標題 */}
              <h2 className="text-3xl md:text-5xl font-light text-slate-800 -mt-16 md:-mt-24 mb-4">
                {experience.title}
              </h2>

              {/* 公司 & 地點 */}
              <div className="flex items-center gap-4 text-slate-400 mb-6">
                <span>{experience.company}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {experience.location}
                </span>
              </div>

              {/* 摘要 */}
              <p className="text-slate-500 leading-relaxed mb-8 max-w-md">
                {experience.summary}
              </p>

              {/* 技能 */}
              <div className="flex flex-wrap gap-2">
                {experience.skills.map(skill => {
                  const Icon = getSkillIcon(skill);
                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-full border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-600 transition-colors"
                    >
                      <Icon size={14} className="flex-shrink-0" />
                      {skill}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 分隔線 */}
      <motion.div
        className="absolute left-1/2 bottom-0 w-px h-32 bg-gradient-to-b from-transparent via-slate-200 to-transparent"
        initial={{ scaleY: 0 }}
        animate={isInView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.8 }}
      />
    </motion.section>
  );
};
