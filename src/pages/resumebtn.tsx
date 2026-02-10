"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, Check } from "lucide-react";

export function EnhancedDownloadButton() {
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [progress, setProgress] = useState(0);

  const handleDownload = () => {
    if (status !== "idle") return;
    setStatus("loading");

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval);
          setStatus("success");
          return 1;
        }
        return prev + 0.05;
      });
    }, 100);
  };

  useEffect(() => {
    if (status === "success") {
      const timer = setTimeout(() => {
        setStatus("idle");
        setProgress(0);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className="relative py-12 flex flex-col items-start justify-center">
      {/* 成功時跳出的可愛上方提示 - 柔和漸層色 */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -50, scale: 1 }}
            exit={{ opacity: 0, y: 0, scale: 0.8 }}
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 bg-gradient-to-r from-indigo-400 to-purple-400 text-white px-4 py-1.5 rounded-full shadow-[0_8px_20px_rgba(129,140,248,0.3)] z-20"
          >
            <div className="bg-white/20 p-0.5 rounded-full">
              <Check size={12} strokeWidth={4} />
            </div>
            <span className="text-xs font-medium whitespace-nowrap tracking-wider">DONE!</span>
            <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-400 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleDownload}
        className="relative h-14 w-56 rounded-2xl flex items-center justify-center overflow-visible group"
        whileTap={{ scale: 0.96 }}
      >
        {/* 玻璃背景層 */}
        <div className={`absolute inset-0 rounded-2xl border border-white/60 backdrop-blur-md transition-all duration-500 ${
          status === "success" 
          ? "bg-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)]" 
          : "bg-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:bg-white/60"
        }`} />

        {/* 外部環繞進度條 - 漸層發光質感 */}
        {status === "loading" && (
          <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none p-[1px]">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
            <motion.rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              rx="16"
              fill="none"
              strokeWidth="4"
              stroke="url(#gradient)"
              strokeLinecap="round"
              style={{
                pathLength: progress,
                filter: "drop-shadow(0 0 5px rgba(129, 140, 248, 0.5))"
              }}
            />
          </svg>
        )}

        {/* 內容切換 */}
        <AnimatePresence mode="wait">
          {status === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 text-slate-700 z-10"
            >
              <Download size={18} className="text-indigo-500" />
              <span className="text-sm font-light tracking-[0.2em]">RESUME.PDF</span>
            </motion.div>
          )}

          {status === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-indigo-500 z-10"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Download size={16} />
              </motion.div>
              <span className="text-xs font-medium tracking-widest">LOADING</span>
            </motion.div>
          )}

          {status === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 text-indigo-600 z-10"
            >
              <motion.div
                animate={{ 
                  y: [0, -4, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1 }}
                className="bg-indigo-50 p-1.5 rounded-lg"
              >
                <FileText size={20} className="text-indigo-500" />
              </motion.div>
              <span className="text-sm font-semibold tracking-wide">OPEN FILE</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}