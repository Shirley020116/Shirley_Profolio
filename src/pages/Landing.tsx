"use client";

import { LightRays } from "@/components/ui/light-rays";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect } from "react";
import { ArrowRight, FileText } from "lucide-react";

export default function LandingPage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const layer1X = useTransform(smoothX, (val) => val / 15);
  const layer1Y = useTransform(smoothY, (val) => val / 15);
  const layer2X = useTransform(smoothX, (val) => val / -12); // 微調係數讓視差更優雅

  const skills = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma", "UI/UX Design"];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-purple-50/20 to-pink-50/30" />
      <LightRays count={4} />
      
      {/* 使用 grid-cols-3 將畫面分為三份 */}
      <div className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-3">
        
        {/* 左側：佔據 2/3 的寬度 (col-span-2) */}
        <div className="flex flex-col justify-center px-12 lg:px-32 md:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-baseline gap-6 mb-8 flex-wrap">
              <h1 className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-7xl font-light tracking-tight text-transparent md:text-7xl">
                Shirley
              </h1>
              <div className="rounded-full bg-white/40 px-5 py-2 backdrop-blur-md border border-white/20 shadow-sm">
                <span className="text-sm font-medium bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent whitespace-nowrap">
                  UI Software Engineer
                </span>
              </div>
            </div>

            <p className="max-w-2xl text-xl font-light text-slate-600/90 leading-relaxed mb-10">
              A Frontend Engineer from Taiwan with UI/UX expertise, passionate about optimizing websites and apps. 
              Always hunting for minimalist and exceptional design inspiration.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              {skills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-4 py-1.5 text-xs font-light tracking-wider text-slate-500 bg-white/40 border border-slate-200/50 rounded-full backdrop-blur-sm shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-3 bg-slate-900 text-white px-10 py-4 rounded-full font-light tracking-[0.1em] transition-all hover:bg-slate-800 hover:shadow-2xl hover:shadow-indigo-500/20"
            >
              <FileText size={20} className="text-slate-400 group-hover:text-white transition-colors" />
              VIEW RESUME
              <ArrowRight size={18} className="ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </motion.button>
          </motion.div>
        </div>

        {/* 右側：佔據 1/3 的寬度 */}
        <div className="relative hidden items-center justify-center md:flex bg-white/10 backdrop-blur-[2px] border-l border-white/20">
          <div className="relative h-full w-full overflow-hidden flex items-center justify-center">
            {/* 較大的漂浮裝飾 */}
            <motion.div
              style={{ x: layer1X, y: layer1Y }}
              className="absolute h-64 w-64 rounded-[3rem] bg-gradient-to-tr from-indigo-200/30 to-purple-200/30 backdrop-blur-2xl border border-white/40 shadow-2xl"
            />
            {/* 較小的裝飾，移動速度不同 */}
            <motion.div
              style={{ x: layer2X, y: layer1Y }}
              className="absolute translate-x-20 -translate-y-20 h-32 w-32 rounded-full bg-gradient-to-bl from-pink-200/20 to-orange-200/20 backdrop-blur-xl border border-white/20"
            />
            {/* 背景暈光 */}
            <div className="absolute h-96 w-96 rounded-full bg-purple-400/10 blur-[120px]" />
          </div>
        </div>

      </div>
    </section>
  );
}