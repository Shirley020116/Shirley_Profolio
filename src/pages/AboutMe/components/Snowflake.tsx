import { motion } from 'framer-motion';

interface SnowflakeProps {
  delay: number;
  duration: number;
  left: string;
  size: number;
}

export const Snowflake: React.FC<SnowflakeProps> = ({ delay, duration, left, size }) => (
  <motion.div
    className="absolute rounded-full bg-white/80 pointer-events-none"
    style={{ left, width: size, height: size }}
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: "100vh", opacity: [0, 1, 1, 0] }}
    transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
  />
);

// 生成雪花資料的工具函數
export const generateSnowflakes = (count: number = 25) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    delay: Math.random() * 10,
    duration: 10 + Math.random() * 10,
    left: `${Math.random() * 100}%`,
    size: 2 + Math.random() * 4,
  }));
};
