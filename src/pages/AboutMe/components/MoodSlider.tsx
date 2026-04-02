import { useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

// 表情符號對應不同狀態
const moods = [
  { emoji: '😴', label: 'Exhausted', color: '#94a3b8' },
  { emoji: '😪', label: 'Tired', color: '#a1a1aa' },
  { emoji: '😐', label: 'Okay', color: '#fbbf24' },
  { emoji: '😊', label: 'Good', color: '#34d399' },
  { emoji: '🔥', label: 'On Fire!', color: '#f97316' },
];

export const MoodSlider: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);
  const sliderWidth = 280;
  const x = useMotionValue(sliderWidth * 0.6); // 預設在 "Good" 位置

  // 計算當前 mood index
  const moodIndex = useTransform(x, [0, sliderWidth], [0, moods.length - 1]);
  const currentMoodIndex = useTransform(moodIndex, (v) => Math.round(Math.min(Math.max(v, 0), moods.length - 1)));

  // 背景漸層
  const bgGradient = useTransform(
    x,
    [0, sliderWidth],
    ['linear-gradient(90deg, #e2e8f0 0%, #fef3c7 100%)', 'linear-gradient(90deg, #fef3c7 0%, #fed7aa 100%)']
  );

  const handleDragEnd = () => {
    setIsDragging(false);
    // Snap to nearest mood
    const idx = Math.round(x.get() / (sliderWidth / (moods.length - 1)));
    const snapX = (idx / (moods.length - 1)) * sliderWidth;
    animate(x, Math.max(0, Math.min(snapX, sliderWidth)), { type: 'spring', damping: 20 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      {/* 標題 */}
      <p className="text-xs text-slate-400 tracking-widest uppercase mb-4">
        Today's Mood
      </p>

      {/* 滑桿容器 */}
      <div className="relative">
        {/* 軌道 */}
        <motion.div
          className="relative h-14 rounded-full overflow-hidden shadow-inner"
          style={{
            width: sliderWidth + 48,
            background: 'linear-gradient(90deg, #f1f5f9 0%, #fef9c3 50%, #ffedd5 100%)',
          }}
        >
          {/* 軌道上的狀態標記 */}
          <div className="absolute inset-0 flex items-center justify-between px-6">
            {moods.map((mood, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-white/50"
              />
            ))}
          </div>
        </motion.div>

        {/* 可拖曳的小人 */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: sliderWidth }}
          dragElastic={0.1}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          style={{ x, left: 24 }}
          className="absolute top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing"
        >
          <motion.div
            animate={{
              scale: isDragging ? 1.2 : 1,
              rotate: isDragging ? [0, -5, 5, 0] : 0,
            }}
            transition={{ rotate: { repeat: isDragging ? Infinity : 0, duration: 0.3 } }}
            className="relative"
          >
            {/* 角色圓圈 */}
            <div className="w-12 h-12 rounded-full bg-white shadow-lg border-2 border-white flex items-center justify-center text-2xl select-none">
              <motion.span
                key={currentMoodIndex.get()}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 15 }}
              >
                {moods[Math.round(Math.min(Math.max(x.get() / (sliderWidth / (moods.length - 1)), 0), moods.length - 1))]?.emoji || '😊'}
              </motion.span>
            </div>

            {/* 拖曳提示 */}
            {!isDragging && (
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -right-8 top-1/2 -translate-y-1/2 text-slate-300 text-xs"
              >
                ←→
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* 狀態文字 */}
      <motion.p
        className="mt-4 text-sm font-medium"
        style={{
          color: moods[Math.round(Math.min(Math.max(x.get() / (sliderWidth / (moods.length - 1)), 0), moods.length - 1))]?.color || '#64748b'
        }}
      >
        <motion.span
          key={currentMoodIndex.get()}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {moods[Math.round(Math.min(Math.max(x.get() / (sliderWidth / (moods.length - 1)), 0), moods.length - 1))]?.label || 'Good'}
        </motion.span>
      </motion.p>
    </motion.div>
  );
};
