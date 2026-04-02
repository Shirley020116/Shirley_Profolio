"use client";

import { useState, useRef, useMemo } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Briefcase } from 'lucide-react';

// Components
import {
  Snowflake,
  generateSnowflakes,
  HeroSection,
  ExperienceSection,
  ExperiencePopup,
} from './components';

// Data & Types
import { experiences } from './data/experiences';
import type { Experience } from './types';

// 預先生成雪花資料
const snowflakes = generateSnowflakes(25);

// Work 區塊標題
const WorkHeader: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
    className="relative py-16 flex flex-col items-center"
  >
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-64 h-64 rounded-full bg-indigo-100/50 blur-3xl" />
    </div>

    <div className="relative z-10 flex flex-col items-center">
      <div className="w-14 h-14 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center mb-4">
        <Briefcase size={24} className="text-indigo-400" />
      </div>
      <h2 className="text-3xl md:text-4xl font-extralight text-slate-800 tracking-wide">
        Work
      </h2>
    </div>
  </motion.div>
);

export const AboutPage: React.FC = () => {
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const smoothProgress = useSpring(scrollYProgress, { damping: 30, stiffness: 100 });

  // 只顯示 Work 經歷
  const workExperiences = useMemo(() => {
    return experiences
      .filter(exp => exp.category === 'work')
      .sort((a, b) => parseInt(b.year) - parseInt(a.year));
  }, []);

  return (
    <div ref={containerRef} className="relative bg-slate-50 min-h-screen">
      {/* 雪花粒子 */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        {snowflakes.map(flake => (
          <Snowflake key={flake.id} {...flake} />
        ))}
      </div>

      {/* 進度指示器 */}
      <motion.div className="fixed left-8 top-1/2 -translate-y-1/2 w-px h-32 bg-slate-200 z-20 hidden md:block">
        <motion.div
          className="w-full bg-indigo-400 origin-top"
          style={{ scaleY: smoothProgress, height: '100%' }}
        />
      </motion.div>

      {/* Hero Section */}
      <HeroSection />

      {/* Work Section */}
      {workExperiences.length > 0 && (
        <>
          <WorkHeader />

          {workExperiences.map((exp, index) => (
            <ExperienceSection
              key={exp.id}
              experience={exp}
              index={index}
              onSelect={() => setSelectedExp(exp)}
            />
          ))}
        </>
      )}

      {/* 結尾過渡區 */}
      <div className="h-24 bg-gradient-to-b from-slate-50 to-slate-100" />

      {/* Popup */}
      <AnimatePresence>
        {selectedExp && (
          <ExperiencePopup
            experience={selectedExp}
            onClose={() => setSelectedExp(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
