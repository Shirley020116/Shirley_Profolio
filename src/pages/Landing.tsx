"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Snowflake } from "lucide-react";
import { LightRays } from "@/components/ui/light-rays";
import { EnhancedDownloadButton } from "./resumebtn";

export default function LandingPage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // 以螢幕中心為 (0,0)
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
  const layer2X = useTransform(smoothX, (val) => val / -10);
  const layer2Y = useTransform(smoothY, (val) => val / -10);

  const skills = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma", "UI/UX Design"];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-purple-50/20 to-pink-50/30" />
      <LightRays count={4} />
      
      <div className="relative z-10 grid h-full w-full grid-cols-1 md:grid-cols-3">
        
        <div className="flex flex-col justify-center px-8 pt-20 lg:px-32 md:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-baseline gap-6 mb-8 flex-wrap">
              <h1 className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-7xl font-extralight tracking-tighter text-transparent md:text-9xl">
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
                  className="px-4 py-1.5 text-xs font-light tracking-wider text-slate-500 bg-white/40 border border-slate-200/50 rounded-full backdrop-blur-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex">
              <EnhancedDownloadButton />
            </div>
          </motion.div>
        </div>

        <div className="relative hidden items-center justify-center md:flex border-l border-white/20 bg-white/5">
          <div className="relative h-full w-full overflow-hidden flex items-center justify-center">
            
            <motion.div 
              style={{ x: layer1X, y: layer1Y, opacity: 0.3 }}
              className="absolute h-[450px] w-[450px] rounded-full border border-dashed border-indigo-300 animate-[spin_30s_linear_infinite]"
            />

            <motion.div
              style={{ x: layer1X, y: layer1Y, rotate: 12 }}
              className="absolute h-72 w-72 rounded-[3.5rem] bg-gradient-to-br from-white/60 to-white/10 backdrop-blur-3xl border border-white/50 shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex items-center justify-center z-20"
            >
              <Snowflake size={48} className="text-indigo-400/40 animate-pulse" />
            </motion.div>

            <motion.div
              style={{ x: layer2X, y: layer2Y }}
              className="absolute translate-x-32 -translate-y-32 h-32 w-32 rounded-full bg-gradient-to-tr from-pink-200/50 to-purple-200/50 backdrop-blur-2xl border border-white/40 shadow-xl z-10"
            />

            <div className="absolute h-[500px] w-[500px] rounded-full bg-gradient-radial from-indigo-500/10 via-transparent to-transparent blur-[120px]" />
          </div>
        </div>
      </div>
    </section>
  );
}