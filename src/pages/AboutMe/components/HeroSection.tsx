import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const HeroSection: React.FC = () => {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // JOURNEY 文字放大效果
  const journeyScale = useTransform(scrollYProgress, [0, 0.5], [1, 2.5]);
  const journeyOpacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 0.8, 0]);
  const journeyY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  const contentOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section ref={heroRef} className="relative h-[100vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* JOURNEY 背景文字 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ scale: journeyScale, opacity: journeyOpacity, y: journeyY }}
        >
          <span className="text-[15vw] font-extralight text-slate-900/[0.03] tracking-tighter whitespace-nowrap">
            JOURNEY
          </span>
        </motion.div>

        {/* 主要內容 */}
        <motion.div
          className="relative z-10 text-center px-8"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-sm tracking-[0.5em] text-slate-400 mb-8"
          >
            SCROLL TO BEGIN
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extralight text-slate-900 mb-6"
          >
            My Story
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-slate-500 max-w-md mx-auto"
          >
            A collection of moments that shaped who I am today.
          </motion.p>
        </motion.div>

        {/* 滾動提示 */}
        <motion.div
          className="absolute bottom-16 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-slate-300 flex justify-center pt-2">
            <motion.div
              className="w-1 h-2 rounded-full bg-slate-400"
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
