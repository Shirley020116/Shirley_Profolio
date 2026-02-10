import React from "react";
import { cn } from "@/lib/utils";

interface LightRaysProps {
  className?: string;
  count?: number;
}

export const LightRays: React.FC<LightRaysProps> = ({
  className,
  count = 5,
}) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <style>{`
        @keyframes gentleFlow {
          0%, 100% { 
            opacity: 0.15;
            transform: scale(0.95) translateY(0);
          }
          50% { 
            opacity: 0.3;
            transform: scale(1.05) translateY(-20px);
          }
        }
      `}</style>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: '-10%',
            left: `${(i / count) * 100 - 10}%`,
            width: '40%',
            height: '120%',
            background: `radial-gradient(ellipse at center, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 70%)`,
            animation: `gentleFlow ${6 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 1.2}s`,
            filter: 'blur(40px)',
            mixBlendMode: 'soft-light',
          }}
        />
      ))}
    </div>
  );
};