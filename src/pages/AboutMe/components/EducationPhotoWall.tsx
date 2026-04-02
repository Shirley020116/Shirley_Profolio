import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useDragControls } from 'framer-motion';
import { MapPin, GraduationCap, Plane } from 'lucide-react';
import type { Experience } from '../types';

interface EducationPhotoWallProps {
  experiences: Experience[];
  onSelect: (exp: Experience) => void;
}

// 照片初始位置（可拖曳後會改變）
const getInitialPositions = (count: number) => {
  const positions = [
    { x: -120, y: 0, rotate: -5 },
    { x: 120, y: 20, rotate: 4 },
    { x: -60, y: 150, rotate: 3 },
    { x: 80, y: 180, rotate: -3 },
  ];
  return positions.slice(0, count);
};

// 地球上的位置標記
interface LocationPin {
  name: string;
  country: string;
  x: number; // 百分比
  y: number; // 百分比
  type: 'student' | 'exchange';
}

// 你可以在這裡修改地點
const locationPins: LocationPin[] = [
  { name: 'University', country: 'Taiwan', x: 78, y: 45, type: 'student' },
  { name: 'Exchange', country: 'Germany', x: 48, y: 35, type: 'exchange' },
];

export const EducationPhotoWall: React.FC<EducationPhotoWallProps> = ({
  experiences,
  onSelect,
}) => {
  const containerRef = useRef(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [zIndexMap, setZIndexMap] = useState<Record<number, number>>({});
  const [topZ, setTopZ] = useState(10);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const bringToFront = (id: number) => {
    setTopZ(prev => prev + 1);
    setZIndexMap(prev => ({ ...prev, [id]: topZ + 1 }));
  };

  const initialPositions = getInitialPositions(experiences.length);

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity }}
      className="relative py-16 md:py-24 overflow-hidden"
    >
      {/* 背景 */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-stone-50/50 to-slate-50" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8">
        {/* 標題 */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-slate-700 mb-2"
          >
            The College Years
          </motion.h2>
          <p className="text-slate-400 text-sm italic">
            drag the photos around ✨
          </p>
        </div>

        {/* 地球 + 照片牆 容器 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* 左側：互動地球 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* 地球背景 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full"
                style={{
                  background: `
                    radial-gradient(circle at 30% 30%, #e0f2fe 0%, #bae6fd 20%, #7dd3fc 40%, #38bdf8 60%, #0ea5e9 80%, #0284c7 100%)
                  `,
                  boxShadow: `
                    inset -20px -20px 40px rgba(0,0,0,0.1),
                    inset 10px 10px 30px rgba(255,255,255,0.3),
                    0 0 60px rgba(14,165,233,0.2)
                  `,
                }}
              >
                {/* 大陸輪廓（簡化版） */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-30">
                  {/* 歐洲 */}
                  <ellipse cx="45" cy="32" rx="12" ry="8" fill="#166534" />
                  {/* 亞洲 */}
                  <ellipse cx="70" cy="38" rx="18" ry="14" fill="#166534" />
                  {/* 非洲 */}
                  <ellipse cx="48" cy="55" rx="8" ry="12" fill="#166534" />
                  {/* 美洲 */}
                  <ellipse cx="22" cy="45" rx="10" ry="18" fill="#166534" />
                </svg>
              </motion.div>

              {/* 地點標記 */}
              {locationPins.map((pin, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
                  className="absolute group"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  {/* 脈衝動畫 */}
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -inset-2 rounded-full"
                    style={{
                      backgroundColor: pin.type === 'exchange' ? '#fbbf24' : '#34d399',
                    }}
                  />

                  {/* 圖釘 */}
                  <div
                    className="relative w-4 h-4 rounded-full border-2 border-white shadow-lg cursor-pointer"
                    style={{
                      backgroundColor: pin.type === 'exchange' ? '#f59e0b' : '#10b981',
                    }}
                  />

                  {/* 小旗子 */}
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute left-6 top-0 whitespace-nowrap"
                  >
                    <div className="relative">
                      <div
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-white shadow-lg"
                        style={{
                          backgroundColor: pin.type === 'exchange' ? '#f59e0b' : '#10b981',
                        }}
                      >
                        <span className="mr-1">{pin.type === 'exchange' ? '✈️' : '🎓'}</span>
                        {pin.country}
                      </div>
                      {/* 三角形箭頭 */}
                      <div
                        className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 w-0 h-0"
                        style={{
                          borderTop: '6px solid transparent',
                          borderBottom: '6px solid transparent',
                          borderRight: `6px solid ${pin.type === 'exchange' ? '#f59e0b' : '#10b981'}`,
                        }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              ))}

              {/* 裝飾光暈 */}
              <div className="absolute -inset-8 rounded-full bg-gradient-radial from-sky-200/30 to-transparent blur-2xl -z-10" />
            </div>
          </motion.div>

          {/* 右側：可拖曳照片牆 */}
          <div className="relative h-[400px] md:h-[450px]">
            {experiences.map((exp, index) => {
              const pos = initialPositions[index] || { x: 0, y: 0, rotate: 0 };
              const isHovered = hoveredId === exp.id;
              const zIndex = zIndexMap[exp.id] || (index + 1);

              return (
                <motion.div
                  key={exp.id}
                  drag
                  dragMomentum={false}
                  dragElastic={0.1}
                  onDragStart={() => bringToFront(exp.id)}
                  initial={{
                    opacity: 0,
                    x: pos.x,
                    y: pos.y,
                    rotate: pos.rotate,
                    scale: 0.8
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
                  whileHover={{ rotate: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onHoverStart={() => setHoveredId(exp.id)}
                  onHoverEnd={() => setHoveredId(null)}
                  onClick={() => onSelect(exp)}
                  className="absolute left-1/2 top-1/2 cursor-grab active:cursor-grabbing"
                  style={{
                    zIndex,
                    x: pos.x,
                    y: pos.y,
                  }}
                >
                  {/* 拍立得卡片 */}
                  <div
                    className="bg-white p-2 pb-12 shadow-xl rounded-sm select-none"
                    style={{
                      width: index === 0 ? 200 : 180,
                      boxShadow: isHovered
                        ? '0 25px 50px -12px rgba(0,0,0,0.3)'
                        : '0 10px 40px -10px rgba(0,0,0,0.2)',
                      transform: `rotate(${pos.rotate}deg)`,
                    }}
                  >
                    {/* 膠帶 */}
                    <div
                      className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 opacity-50"
                      style={{
                        background: 'linear-gradient(180deg, rgba(251,191,36,0.5) 0%, rgba(251,191,36,0.3) 100%)',
                      }}
                    />

                    {/* 圖片 */}
                    <div className="relative aspect-square bg-slate-100 overflow-hidden">
                      {exp.image ? (
                        <img
                          src={exp.image}
                          alt={exp.title}
                          className="w-full h-full object-cover pointer-events-none"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                          {exp.subCategory === 'exchange' ? (
                            <Plane size={28} className="text-amber-300" />
                          ) : (
                            <GraduationCap size={28} className="text-emerald-300" />
                          )}
                        </div>
                      )}
                    </div>

                    {/* 文字 */}
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-xs font-medium text-slate-700 truncate">
                        {exp.title}
                      </p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-0.5">
                        <MapPin size={8} />
                        {exp.location} · {exp.year}
                      </p>
                    </div>
                  </div>

                  {/* 圖釘 */}
                  <div
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full shadow-md"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${exp.color}, ${exp.color}aa)`,
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 提示文字 */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-slate-400 mt-8"
        >
          Hover on the globe pins to see locations • Click photos for details
        </motion.p>
      </div>
    </motion.section>
  );
};
