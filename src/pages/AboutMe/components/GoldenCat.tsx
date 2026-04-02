import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiReact, SiTypescript, SiTailwindcss, SiNodedotjs, SiPython,
  SiFigma, SiGit
} from 'react-icons/si';

// 貓咪狀態
type CatState = 'idle' | 'sleeping' | 'stretching' | 'licking' | 'looking' | 'happy' | 'pointing' | 'chasing';

// 技能 icons
const skillIcons = [
  { Icon: SiReact, color: '#61DAFB', name: 'React' },
  { Icon: SiTypescript, color: '#3178C6', name: 'TypeScript' },
  { Icon: SiTailwindcss, color: '#06B6D4', name: 'Tailwind' },
  { Icon: SiNodedotjs, color: '#339933', name: 'Node.js' },
  { Icon: SiPython, color: '#3776AB', name: 'Python' },
  { Icon: SiFigma, color: '#F24E1E', name: 'Figma' },
  { Icon: SiGit, color: '#F05032', name: 'Git' },
];

// 金漸層小貓 SVG
const GoldenCatSVG: React.FC<{ state: CatState; isHovered: boolean }> = ({ state, isHovered }) => {
  const isSleeping = state === 'sleeping';
  const isStretching = state === 'stretching';
  const isLicking = state === 'licking';
  const isLooking = state === 'looking' || isHovered;
  const isHappy = state === 'happy';
  const isPointing = state === 'pointing';
  const isChasing = state === 'chasing';

  return (
    <svg
      width="80"
      height="60"
      viewBox="0 0 80 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm"
    >
      <defs>
        {/* 金漸層 */}
        <linearGradient id="goldenFur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E6D3" />
          <stop offset="30%" stopColor="#E8D4B8" />
          <stop offset="60%" stopColor="#D4B896" />
          <stop offset="100%" stopColor="#C4A67C" />
        </linearGradient>
        <linearGradient id="goldenFurDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4B896" />
          <stop offset="100%" stopColor="#B89B6A" />
        </linearGradient>
      </defs>

      {/* 身體 */}
      <motion.ellipse
        cx="40"
        cy="42"
        rx={isStretching ? 22 : 18}
        ry={isStretching ? 10 : 12}
        fill="url(#goldenFur)"
        stroke="#C4A67C"
        strokeWidth="1"
        animate={isStretching ? { rx: [18, 22, 18], ry: [12, 10, 12] } : {}}
        transition={{ duration: 2, repeat: isStretching ? Infinity : 0 }}
      />

      {/* 尾巴 */}
      <motion.path
        d={isSleeping
          ? "M58 44 Q70 50, 65 42 Q60 34, 52 38"
          : isHappy
          ? "M58 40 Q72 30, 68 20"
          : isChasing
          ? "M58 40 Q75 35, 70 25"
          : "M58 40 Q72 38, 68 30"
        }
        stroke="url(#goldenFurDark)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        animate={isHappy || isChasing ? {
          d: ["M58 40 Q72 30, 68 20", "M58 40 Q72 35, 70 18", "M58 40 Q72 30, 68 20"]
        } : {}}
        transition={{ duration: 0.3, repeat: (isHappy || isChasing) ? Infinity : 0 }}
      />

      {/* 後腳 */}
      <ellipse cx="50" cy="50" rx="6" ry="4" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />
      <ellipse cx="30" cy="50" rx="6" ry="4" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />

      {/* 前腳 */}
      {isStretching ? (
        <>
          <motion.ellipse
            cx="20" cy="48" rx="8" ry="4"
            fill="url(#goldenFur)"
            stroke="#C4A67C"
            strokeWidth="0.5"
            animate={{ cx: [20, 15, 20] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <ellipse cx="35" cy="50" rx="5" ry="3" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />
        </>
      ) : isPointing ? (
        <>
          <ellipse cx="25" cy="50" rx="5" ry="3" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />
          <motion.g animate={{ rotate: [-20, -25, -20], y: [0, -2, 0] }} transition={{ duration: 1, repeat: Infinity }}>
            <ellipse cx="22" cy="42" rx="5" ry="3" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" transform="rotate(-30 22 42)" />
          </motion.g>
        </>
      ) : (
        <>
          <ellipse cx="25" cy="50" rx="5" ry="3" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />
          <ellipse cx="35" cy="50" rx="5" ry="3" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />
        </>
      )}

      {/* 頭 */}
      <motion.circle
        cx="25"
        cy="30"
        r="14"
        fill="url(#goldenFur)"
        stroke="#C4A67C"
        strokeWidth="1"
        animate={isLooking ? { cy: [30, 28, 30] } : isLicking ? { rotate: [0, 10, 0] } : {}}
        transition={{ duration: isLooking ? 0.3 : 1, repeat: isLicking ? Infinity : 0 }}
      />

      {/* 耳朵 */}
      <path d="M14 20 L10 8 L20 16 Z" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />
      <path d="M16 18 L13 10 L19 15 Z" fill="#FFD5D5" />
      <path d="M36 20 L40 8 L30 16 Z" fill="url(#goldenFur)" stroke="#C4A67C" strokeWidth="0.5" />
      <path d="M34 18 L37 10 L31 15 Z" fill="#FFD5D5" />

      {/* 臉部表情 */}
      {isSleeping ? (
        // 睡覺 - 閉眼 + zzz
        <>
          <path d="M18 28 Q21 26, 24 28" stroke="#8B7355" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M26 28 Q29 26, 32 28" stroke="#8B7355" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <motion.text
            x="42"
            y="18"
            fontSize="8"
            fill="#94a3b8"
            animate={{ opacity: [0, 1, 0], y: [18, 14, 10] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            z
          </motion.text>
          <motion.text
            x="48"
            y="14"
            fontSize="6"
            fill="#94a3b8"
            animate={{ opacity: [0, 1, 0], y: [14, 10, 6] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            z
          </motion.text>
        </>
      ) : isHappy ? (
        // 開心 - 瞇眼笑
        <>
          <path d="M18 28 Q21 30, 24 28" stroke="#8B7355" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M26 28 Q29 30, 32 28" stroke="#8B7355" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* 腮紅 */}
          <circle cx="16" cy="33" r="3" fill="#FFB5B5" opacity="0.5" />
          <circle cx="34" cy="33" r="3" fill="#FFB5B5" opacity="0.5" />
        </>
      ) : (
        // 一般 - 圓眼睛
        <>
          <motion.g animate={isLooking ? { y: -2 } : {}}>
            <circle cx="20" cy="28" r="3" fill="#8B7355" />
            <circle cx="30" cy="28" r="3" fill="#8B7355" />
            {/* 眼睛高光 */}
            <circle cx="21" cy="27" r="1" fill="white" />
            <circle cx="31" cy="27" r="1" fill="white" />
          </motion.g>
          {isLooking && (
            <>
              <circle cx="16" cy="33" r="2.5" fill="#FFB5B5" opacity="0.4" />
              <circle cx="34" cy="33" r="2.5" fill="#FFB5B5" opacity="0.4" />
            </>
          )}
        </>
      )}

      {/* 鼻子 */}
      <ellipse cx="25" cy="34" rx="2" ry="1.5" fill="#FFB5B5" />

      {/* 嘴巴 */}
      {isLicking ? (
        <motion.g animate={{ rotate: [0, 5, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>
          <path d="M25 35.5 Q25 38, 23 38" stroke="#8B7355" strokeWidth="0.8" fill="none" />
          <path d="M25 35.5 Q25 38, 27 38" stroke="#8B7355" strokeWidth="0.8" fill="none" />
          {/* 舌頭 */}
          <ellipse cx="25" cy="39" rx="3" ry="2" fill="#FF9999" />
        </motion.g>
      ) : isHappy ? (
        <path d="M22 36 Q25 39, 28 36" stroke="#8B7355" strokeWidth="0.8" fill="none" />
      ) : (
        <>
          <path d="M25 35.5 Q25 37, 23 37" stroke="#8B7355" strokeWidth="0.8" fill="none" />
          <path d="M25 35.5 Q25 37, 27 37" stroke="#8B7355" strokeWidth="0.8" fill="none" />
        </>
      )}

      {/* 鬍鬚 */}
      <line x1="10" y1="32" x2="17" y2="33" stroke="#C4A67C" strokeWidth="0.5" />
      <line x1="10" y1="35" x2="17" y2="35" stroke="#C4A67C" strokeWidth="0.5" />
      <line x1="33" y1="33" x2="40" y2="32" stroke="#C4A67C" strokeWidth="0.5" />
      <line x1="33" y1="35" x2="40" y2="35" stroke="#C4A67C" strokeWidth="0.5" />
    </svg>
  );
};

// 飄過的技能 icon
const FloatingSkill: React.FC<{
  skill: typeof skillIcons[0];
  onCatch: () => void;
  startX: number;
}> = ({ skill, onCatch, startX }) => {
  const { Icon, color, name } = skill;

  return (
    <motion.div
      className="absolute cursor-pointer"
      initial={{ x: startX, y: Math.random() * 30 + 10, opacity: 0 }}
      animate={{
        x: [startX, startX - 300],
        y: [null, Math.random() * 20 + 15],
        opacity: [0, 1, 1, 0]
      }}
      transition={{ duration: 6, ease: "linear" }}
      onClick={onCatch}
      whileHover={{ scale: 1.3 }}
      title={name}
    >
      <Icon size={20} color={color} />
    </motion.div>
  );
};

// 對話泡泡
const SpeechBubble: React.FC<{ message: string }> = ({ message }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8, y: 5 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.8, y: 5 }}
    className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap"
  >
    <div className="bg-white px-3 py-1.5 rounded-full shadow-md text-xs text-slate-600 border border-slate-100">
      {message}
    </div>
    <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-white border-r border-b border-slate-100 transform rotate-45" />
  </motion.div>
);

export const GoldenCat: React.FC = () => {
  const [catState, setCatState] = useState<CatState>('idle');
  const [isHovered, setIsHovered] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [floatingSkills, setFloatingSkills] = useState<Array<{ id: number; skill: typeof skillIcons[0] }>>([]);
  const [caughtSkills, setCaughtSkills] = useState<string[]>([]);
  const idleTimeRef = useRef<number>();
  const stateTimeRef = useRef<number>();
  const skillTimeRef = useRef<number>();

  const messages = {
    looking: ['喵?', '你好呀!', '嗨~'],
    happy: ['喵喵喵!', '開心!', '摸摸~'],
    pointing: ['↑ 看看上面', '往上滑滑看~', '我的作品在上面喔'],
    sleeping: ['zzZ...', '呼嚕呼嚕...'],
    caught: ['抓到了!', 'Got it!', '收集+1'],
  };

  const showRandomMessage = useCallback((type: keyof typeof messages) => {
    const msgs = messages[type];
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    setMessage(msg);
    setTimeout(() => setMessage(null), 2000);
  }, []);

  // 隨機切換 idle 狀態
  useEffect(() => {
    const randomIdleState = () => {
      if (isHovered) return;

      const states: CatState[] = ['idle', 'sleeping', 'stretching', 'licking', 'pointing'];
      const weights = [0.3, 0.25, 0.15, 0.15, 0.15];

      let random = Math.random();
      let newState: CatState = 'idle';

      for (let i = 0; i < states.length; i++) {
        random -= weights[i];
        if (random <= 0) {
          newState = states[i];
          break;
        }
      }

      setCatState(newState);

      if (newState === 'pointing') {
        showRandomMessage('pointing');
      } else if (newState === 'sleeping') {
        setTimeout(() => showRandomMessage('sleeping'), 1000);
      }
    };

    // 每 5-10 秒切換狀態
    const scheduleNext = () => {
      const delay = 5000 + Math.random() * 5000;
      stateTimeRef.current = window.setTimeout(() => {
        randomIdleState();
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    return () => {
      if (stateTimeRef.current) clearTimeout(stateTimeRef.current);
    };
  }, [isHovered, showRandomMessage]);

  // 定時生成技能 icon
  useEffect(() => {
    const spawnSkill = () => {
      const skill = skillIcons[Math.floor(Math.random() * skillIcons.length)];
      const id = Date.now();
      setFloatingSkills(prev => [...prev, { id, skill }]);

      // 6 秒後移除
      setTimeout(() => {
        setFloatingSkills(prev => prev.filter(s => s.id !== id));
      }, 6000);
    };

    // 每 8-15 秒生成一個
    const scheduleNext = () => {
      const delay = 8000 + Math.random() * 7000;
      skillTimeRef.current = window.setTimeout(() => {
        spawnSkill();
        scheduleNext();
      }, delay);
    };

    // 初始延遲
    setTimeout(scheduleNext, 3000);

    return () => {
      if (skillTimeRef.current) clearTimeout(skillTimeRef.current);
    };
  }, []);

  // Hover 反應
  const handleMouseEnter = () => {
    setIsHovered(true);
    setCatState('looking');
    showRandomMessage('looking');
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCatState('idle');
  };

  // 點擊反應
  const handleClick = () => {
    setCatState('happy');
    showRandomMessage('happy');
    setTimeout(() => {
      if (!isHovered) setCatState('idle');
    }, 2000);
  };

  // 抓到技能
  const handleCatchSkill = (skillId: number, skillName: string) => {
    setCatState('chasing');
    setFloatingSkills(prev => prev.filter(s => s.id !== skillId));

    if (!caughtSkills.includes(skillName)) {
      setCaughtSkills(prev => [...prev, skillName]);
    }

    showRandomMessage('caught');
    setTimeout(() => setCatState('idle'), 1000);
  };

  return (
    <div className="flex flex-col items-center">
      {/* 收集的技能 */}
      {caughtSkills.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-2 mb-4 flex-wrap justify-center"
        >
          {caughtSkills.map((name) => {
            const skill = skillIcons.find(s => s.name === name);
            if (!skill) return null;
            return (
              <motion.div
                key={name}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center"
                title={name}
              >
                <skill.Icon size={14} color={skill.color} />
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* 貓咪區域 */}
      <div
        className="relative cursor-pointer select-none"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* 飄過的技能 */}
        {floatingSkills.map(({ id, skill }) => (
          <FloatingSkill
            key={id}
            skill={skill}
            startX={150}
            onCatch={() => handleCatchSkill(id, skill.name)}
          />
        ))}

        {/* 對話泡泡 */}
        <AnimatePresence>
          {message && <SpeechBubble message={message} />}
        </AnimatePresence>

        {/* 貓咪 */}
        <motion.div
          animate={catState === 'chasing' ? { x: [0, 20, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          <GoldenCatSVG state={catState} isHovered={isHovered} />
        </motion.div>
      </div>

      {/* 提示文字 */}
      <p className="text-[10px] text-slate-300 mt-3">
        {caughtSkills.length > 0
          ? `collected ${caughtSkills.length}/${skillIcons.length} skills`
          : 'click to pet · catch floating skills'
        }
      </p>
    </div>
  );
};
