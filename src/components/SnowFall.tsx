"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const Snowfall = () => {
  const [flakes, setFlakes] = useState<any[]>([]);

  useEffect(() => {
    // 產生 50 顆具有隨機屬性的雪花
    const newFlakes = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 1, // 1px ~ 5px
      x: Math.random() * 100, // 0% ~ 100%
      delay: Math.random() * 10,
      duration: Math.random() * 10 + 10, // 10s ~ 20s
      opacity: Math.random() * 0.6 + 0.2,
      blur: Math.random() > 0.8 ? "4px" : "0px", // 隨機產生前景模糊雪花
    }));
    setFlakes(newFlakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {flakes.map((flake) => (
        <motion.div
          key={flake.id}
          initial={{ y: -20, x: `${flake.x}vw`, opacity: 0 }}
          animate={{ 
            y: "110vh",
            x: `${flake.x + (Math.random() * 10 - 5)}vw`, // 輕微隨機左右飄動
            opacity: [0, flake.opacity, flake.opacity, 0] 
          }}
          transition={{
            duration: flake.duration,
            repeat: Infinity,
            delay: flake.delay,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: flake.size,
            height: flake.size,
            backgroundColor: "white",
            borderRadius: "50%",
            filter: `blur(${flake.blur})`,
            boxShadow: flake.size > 3 ? "0 0 8px white" : "none",
          }}
        />
      ))}
    </div>
  );
};