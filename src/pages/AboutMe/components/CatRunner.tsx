import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';

// 角色類型
type CharacterType = 'cat' | 'dog' | 'rabbit';
type CharacterState = 'default' | 'happy' | 'dead';

// 簡約線條小貓 SVG
const LineCat: React.FC<{ isJumping: boolean; isWalking: boolean; state: CharacterState }> = ({ isJumping, isWalking, state }) => (
  <svg
    width="40"
    height="30"
    viewBox="0 0 40 30"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-slate-600"
  >
    {/* 身體 */}
    <ellipse cx="20" cy="18" rx="12" ry="8" />
    {/* 頭 */}
    <circle cx="32" cy="12" r="6" />
    {/* 耳朵 */}
    <path d="M28 6 L30 2 L32 6" />
    <path d="M34 6 L36 2 L38 6" />
    {/* 尾巴 */}
    <motion.path
      d="M8 16 Q2 12, 4 6"
      animate={{
        d: state === 'happy'
          ? ["M8 16 Q2 8, 6 4", "M8 16 Q4 6, 8 2", "M8 16 Q2 8, 6 4"]
          : state === 'dead'
          ? "M8 18 Q4 20, 2 22"
          : isWalking
          ? ["M8 16 Q2 12, 4 6", "M8 16 Q2 14, 6 8", "M8 16 Q2 12, 4 6"]
          : "M8 16 Q2 12, 4 6"
      }}
      transition={{ duration: state === 'happy' ? 0.2 : 0.3, repeat: (isWalking || state === 'happy') ? Infinity : 0 }}
    />
    {/* 眼睛 */}
    {state === 'dead' ? (
      <>
        <path d="M32 10 L34 12" />
        <path d="M34 10 L32 12" />
      </>
    ) : state === 'happy' ? (
      <path d="M32 11 Q33 9, 34 11" />
    ) : (
      <circle cx="34" cy="11" r="1" fill="currentColor" />
    )}
    {/* 嘴巴 */}
    {state === 'happy' && <path d="M34 14 Q35 16, 36 14" />}
    {state === 'dead' && <path d="M34 15 Q35 14, 36 15" />}
    {/* 鬍鬚 */}
    <path d="M36 14 L40 13" />
    <path d="M36 15 L40 16" />
    {/* 腳 */}
    {state === 'dead' ? (
      <g>
        <line x1="14" y1="26" x2="12" y2="30" />
        <line x1="18" y1="26" x2="16" y2="30" />
        <line x1="22" y1="26" x2="24" y2="30" />
        <line x1="26" y1="26" x2="28" y2="30" />
      </g>
    ) : (
      <>
        <motion.g
          animate={isWalking && !isJumping ? { y: [0, -2, 0] } : { y: 0 }}
          transition={{ duration: 0.15, repeat: isWalking && !isJumping ? Infinity : 0 }}
        >
          <line x1="14" y1="26" x2="14" y2="30" />
          <line x1="26" y1="26" x2="26" y2="30" />
        </motion.g>
        <motion.g
          animate={isWalking && !isJumping ? { y: [0, 2, 0] } : { y: 0 }}
          transition={{ duration: 0.15, repeat: isWalking && !isJumping ? Infinity : 0 }}
        >
          <line x1="18" y1="26" x2="18" y2="30" />
          <line x1="22" y1="26" x2="22" y2="30" />
        </motion.g>
      </>
    )}
    {/* 開心時的星星 */}
    {state === 'happy' && (
      <motion.g
        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
        transition={{ duration: 0.5, repeat: Infinity }}
      >
        <text x="38" y="6" fontSize="6" fill="currentColor">✦</text>
      </motion.g>
    )}
  </svg>
);

// 簡約線條小狗 SVG
const LineDog: React.FC<{ isJumping: boolean; isWalking: boolean; state: CharacterState }> = ({ isJumping, isWalking, state }) => (
  <svg
    width="44"
    height="30"
    viewBox="0 0 44 30"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-slate-600"
  >
    {/* 身體 */}
    <ellipse cx="20" cy="18" rx="14" ry="8" />
    {/* 頭 */}
    <circle cx="34" cy="14" r="6" />
    {/* 鼻子/嘴巴 */}
    <ellipse cx="40" cy="15" rx="3" ry="2" />
    <circle cx="41" cy="14" r="1" fill="currentColor" />
    {/* 耳朵（垂下來的） */}
    <motion.path
      d="M30 10 Q28 6, 26 10 Q26 14, 28 14"
      animate={state === 'happy' ? { d: ["M30 10 Q28 6, 26 10 Q26 14, 28 14", "M30 8 Q28 4, 26 8 Q26 12, 28 12", "M30 10 Q28 6, 26 10 Q26 14, 28 14"] } : {}}
      transition={{ duration: 0.3, repeat: state === 'happy' ? Infinity : 0 }}
    />
    {/* 尾巴 */}
    <motion.path
      d="M6 16 Q2 14, 4 10"
      animate={{
        d: state === 'happy'
          ? ["M6 14 Q2 10, 6 6", "M6 14 Q4 8, 8 4", "M6 14 Q2 10, 6 6"]
          : state === 'dead'
          ? "M6 20 Q4 22, 2 24"
          : isWalking
          ? ["M6 16 Q2 14, 4 10", "M6 16 Q4 12, 6 8", "M6 16 Q2 14, 4 10"]
          : "M6 16 Q2 14, 4 10"
      }}
      transition={{ duration: state === 'happy' ? 0.15 : 0.3, repeat: (isWalking || state === 'happy') ? Infinity : 0 }}
    />
    {/* 眼睛 */}
    {state === 'dead' ? (
      <>
        <path d="M33 12 L35 14" />
        <path d="M35 12 L33 14" />
      </>
    ) : state === 'happy' ? (
      <path d="M33 13 Q34 11, 35 13" />
    ) : (
      <circle cx="35" cy="13" r="1" fill="currentColor" />
    )}
    {/* 嘴巴 */}
    {state === 'happy' && <path d="M39 17 Q40 19, 41 17" />}
    {state === 'dead' && <path d="M39 17 L41 17" />}
    {/* 舌頭（開心時） */}
    {state === 'happy' && (
      <motion.path
        d="M40 17 Q40 20, 41 20"
        stroke="#f87171"
        animate={{ d: ["M40 17 Q40 20, 41 20", "M40 17 Q40 21, 42 21", "M40 17 Q40 20, 41 20"] }}
        transition={{ duration: 0.3, repeat: Infinity }}
      />
    )}
    {/* 腳 */}
    {state === 'dead' ? (
      <g>
        <line x1="12" y1="26" x2="10" y2="30" />
        <line x1="18" y1="26" x2="16" y2="30" />
        <line x1="24" y1="26" x2="26" y2="30" />
        <line x1="28" y1="26" x2="30" y2="30" />
      </g>
    ) : (
      <>
        <motion.g
          animate={isWalking && !isJumping ? { y: [0, -2, 0] } : { y: 0 }}
          transition={{ duration: 0.15, repeat: isWalking && !isJumping ? Infinity : 0 }}
        >
          <line x1="12" y1="26" x2="12" y2="30" />
          <line x1="28" y1="26" x2="28" y2="30" />
        </motion.g>
        <motion.g
          animate={isWalking && !isJumping ? { y: [0, 2, 0] } : { y: 0 }}
          transition={{ duration: 0.15, repeat: isWalking && !isJumping ? Infinity : 0 }}
        >
          <line x1="18" y1="26" x2="18" y2="30" />
          <line x1="24" y1="26" x2="24" y2="30" />
        </motion.g>
      </>
    )}
  </svg>
);

// 簡約線條兔子 SVG
const LineRabbit: React.FC<{ isJumping: boolean; isWalking: boolean; state: CharacterState }> = ({ isJumping, isWalking, state }) => (
  <svg
    width="36"
    height="34"
    viewBox="0 0 36 34"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-slate-600"
  >
    {/* 身體 */}
    <ellipse cx="18" cy="22" rx="10" ry="8" />
    {/* 頭 */}
    <circle cx="28" cy="18" r="6" />
    {/* 長耳朵 */}
    <motion.path
      d="M25 12 Q24 4, 26 0 Q28 4, 27 12"
      animate={state === 'happy' ? { d: ["M25 12 Q24 4, 26 0 Q28 4, 27 12", "M24 12 Q22 4, 25 0 Q28 4, 26 12", "M25 12 Q24 4, 26 0 Q28 4, 27 12"] } : {}}
      transition={{ duration: 0.2, repeat: state === 'happy' ? Infinity : 0 }}
    />
    <motion.path
      d="M29 12 Q28 4, 30 0 Q32 4, 31 12"
      animate={state === 'happy' ? { d: ["M29 12 Q28 4, 30 0 Q32 4, 31 12", "M30 12 Q30 4, 32 0 Q34 4, 32 12", "M29 12 Q28 4, 30 0 Q32 4, 31 12"] } : {}}
      transition={{ duration: 0.2, repeat: state === 'happy' ? Infinity : 0, delay: 0.1 }}
    />
    {/* 尾巴（圓球） */}
    <motion.circle
      cx="8" cy="22" r="3"
      fill="none"
      animate={state === 'happy' ? { scale: [1, 1.2, 1] } : {}}
      transition={{ duration: 0.3, repeat: state === 'happy' ? Infinity : 0 }}
    />
    {/* 眼睛 */}
    {state === 'dead' ? (
      <>
        <path d="M28 16 L30 18" />
        <path d="M30 16 L28 18" />
      </>
    ) : state === 'happy' ? (
      <path d="M28 17 Q29 15, 30 17" />
    ) : (
      <circle cx="30" cy="17" r="1.5" fill="currentColor" />
    )}
    {/* 鼻子 */}
    <circle cx="33" cy="19" r="1" fill={state === 'happy' ? '#f9a8d4' : 'currentColor'} />
    {/* 嘴巴 */}
    {state === 'happy' && <path d="M32 21 Q33 23, 34 21" />}
    {state === 'dead' && <path d="M32 21 Q33 20, 34 21" />}
    {/* 腳 */}
    {state === 'dead' ? (
      <g>
        <ellipse cx="12" cy="30" rx="3" ry="2" />
        <ellipse cx="24" cy="30" rx="3" ry="2" />
      </g>
    ) : (
      <>
        <motion.g
          animate={isWalking && !isJumping ? { y: [0, -3, 0] } : isJumping ? { y: -2 } : { y: 0 }}
          transition={{ duration: 0.2, repeat: isWalking && !isJumping ? Infinity : 0 }}
        >
          <ellipse cx="12" cy="30" rx="3" ry="2" />
        </motion.g>
        <motion.g
          animate={isWalking && !isJumping ? { y: [0, 3, 0] } : isJumping ? { y: -2 } : { y: 0 }}
          transition={{ duration: 0.2, repeat: isWalking && !isJumping ? Infinity : 0 }}
        >
          <ellipse cx="24" cy="30" rx="3" ry="2" />
        </motion.g>
      </>
    )}
  </svg>
);

// 角色選擇器
const CharacterSelector: React.FC<{
  selected: CharacterType;
  onSelect: (type: CharacterType) => void;
}> = ({ selected, onSelect }) => (
  <div className="flex gap-2 justify-center mb-2">
    {(['cat', 'dog', 'rabbit'] as CharacterType[]).map((type) => (
      <button
        key={type}
        onClick={() => onSelect(type)}
        className={`px-2 py-1 text-xs rounded-full transition-all ${
          selected === type
            ? 'bg-slate-200 text-slate-700'
            : 'bg-transparent text-slate-400 hover:text-slate-500'
        }`}
      >
        {type === 'cat' ? '🐱' : type === 'dog' ? '🐶' : '🐰'}
      </button>
    ))}
  </div>
);

// 角色渲染器
const Character: React.FC<{
  type: CharacterType;
  isJumping: boolean;
  isWalking: boolean;
  state: CharacterState;
}> = ({ type, isJumping, isWalking, state }) => {
  switch (type) {
    case 'dog':
      return <LineDog isJumping={isJumping} isWalking={isWalking} state={state} />;
    case 'rabbit':
      return <LineRabbit isJumping={isJumping} isWalking={isWalking} state={state} />;
    default:
      return <LineCat isJumping={isJumping} isWalking={isWalking} state={state} />;
  }
};

// 障礙物 SVG
const Obstacle: React.FC = () => (
  <svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-400">
    {/* 仙人掌 */}
    <line x1="10" y1="24" x2="10" y2="8" />
    <path d="M10 14 Q4 14, 4 10 Q4 6, 10 8" />
    <path d="M10 12 Q16 12, 16 8 Q16 4, 10 6" />
  </svg>
);

// 高分門檻
const HIGH_SCORE_THRESHOLD = 50;

export const CatRunner: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [jumpCount, setJumpCount] = useState(0); // 追蹤跳躍次數（用於二連跳）
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [obstacles, setObstacles] = useState<number[]>([]);
  const [characterType, setCharacterType] = useState<CharacterType>('cat');
  const [characterState, setCharacterState] = useState<CharacterState>('default');
  const [showCelebration, setShowCelebration] = useState(false);

  const catY = useAnimation();
  const gameRef = useRef<HTMLDivElement>(null);
  const gameLoopRef = useRef<number>();
  const obstacleTimerRef = useRef<number>();
  const isInAirRef = useRef(false);

  const jump = useCallback(() => {
    if (gameOver) return;

    // 允許二連跳：地面上可以跳，空中只能再跳一次
    if (jumpCount >= 2) return;

    const newJumpCount = jumpCount + 1;
    setJumpCount(newJumpCount);
    setIsJumping(true);
    isInAirRef.current = true;

    // 根據是第一跳還是第二跳調整高度
    const jumpHeight = newJumpCount === 1 ? -45 : -35;

    catY.stop();
    catY.start({
      y: [undefined, jumpHeight, 0],
      transition: {
        duration: newJumpCount === 1 ? 0.55 : 0.45,
        times: [0, 0.4, 1],
        ease: "easeOut"
      }
    }).then(() => {
      setIsJumping(false);
      setJumpCount(0);
      isInAirRef.current = false;
    });
  }, [jumpCount, gameOver, catY]);

  const startGame = useCallback(() => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setObstacles([]);
    setJumpCount(0);
    setCharacterState('default');
    setShowCelebration(false);
    catY.set({ y: 0 });
  }, [catY]);

  const endGame = useCallback((finalScore: number) => {
    setIsPlaying(false);
    setGameOver(true);
    setCharacterState('dead');
    if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    if (obstacleTimerRef.current) clearInterval(obstacleTimerRef.current);

    // 檢查是否破紀錄
    if (finalScore > highScore) {
      setHighScore(finalScore);
      // 短暫延遲後顯示慶祝
      setTimeout(() => {
        if (finalScore >= HIGH_SCORE_THRESHOLD) {
          setCharacterState('happy');
          setShowCelebration(true);
        }
      }, 500);
    }
  }, [highScore]);

  // 鍵盤事件
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 只有 Enter 可以開始/重新開始遊戲
      if (e.code === 'Enter') {
        if (!isPlaying || gameOver) {
          e.preventDefault();
          startGame();
        }
      }
      // Space 只有在遊戲進行中才能跳躍
      if (e.code === 'Space' && isPlaying && !gameOver) {
        e.preventDefault();
        jump();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, gameOver, jump, startGame]);

  // 遊戲邏輯
  useEffect(() => {
    if (!isPlaying) return;

    let currentScore = 0;

    // 生成障礙物
    obstacleTimerRef.current = window.setInterval(() => {
      setObstacles(prev => [...prev, Date.now()]);
    }, 2000);

    // 遊戲循環
    let lastTime = performance.now();
    const gameLoop = (currentTime: number) => {
      const delta = currentTime - lastTime;

      if (delta > 100) {
        currentScore += 1;
        setScore(currentScore);
        lastTime = currentTime;
      }

      // 移除超出畫面的障礙物
      setObstacles(prev => prev.filter(t => Date.now() - t < 3000));

      // 碰撞檢測（簡化版）
      const catElement = gameRef.current?.querySelector('.cat-hitbox');
      const obstacleElements = gameRef.current?.querySelectorAll('.obstacle');

      if (catElement && obstacleElements) {
        const catRect = catElement.getBoundingClientRect();

        obstacleElements.forEach(obs => {
          const obsRect = obs.getBoundingClientRect();
          const isColliding =
            catRect.right > obsRect.left + 10 &&
            catRect.left < obsRect.right - 10 &&
            catRect.bottom > obsRect.top + 5;

          if (isColliding) {
            endGame(currentScore);
          }
        });
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      if (obstacleTimerRef.current) clearInterval(obstacleTimerRef.current);
    };
  }, [isPlaying, endGame]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center py-8"
    >
      {/* 角色選擇 */}
      <CharacterSelector selected={characterType} onSelect={setCharacterType} />

      {/* 遊戲區域 */}
      <div
        ref={gameRef}
        className={`relative w-full max-w-md h-24 overflow-hidden ${isPlaying && !gameOver ? 'cursor-pointer' : 'cursor-default'}`}
        onClick={() => {
          // 只有遊戲進行中點擊才能跳躍
          if (isPlaying && !gameOver) {
            jump();
          }
        }}
      >
        {/* 地面線條 */}
        <div className="absolute bottom-4 left-0 right-0 h-px bg-slate-300" />

        {/* 角色 */}
        <motion.div
          className="absolute bottom-4 left-12 cat-hitbox"
          animate={catY}
        >
          <Character
            type={characterType}
            isJumping={isJumping}
            isWalking={isPlaying && !gameOver}
            state={characterState}
          />
        </motion.div>

        {/* 障礙物 */}
        {isPlaying && obstacles.map(timestamp => (
          <motion.div
            key={timestamp}
            className="absolute bottom-4 obstacle"
            initial={{ x: 400 }}
            animate={{ x: -50 }}
            transition={{ duration: 3, ease: "linear" }}
          >
            <Obstacle />
          </motion.div>
        ))}

        {/* 分數與最高分 */}
        {(isPlaying || gameOver) && (
          <div className="absolute top-2 right-4 text-xs text-slate-400 font-mono flex flex-col items-end">
            <span>{score}</span>
            {highScore > 0 && (
              <span className="text-[10px] text-slate-300">HI: {highScore}</span>
            )}
          </div>
        )}

        {/* 二連跳提示 */}
        {isPlaying && jumpCount === 1 && isJumping && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-2 left-4 text-[10px] text-indigo-400"
          >
            Double jump!
          </motion.div>
        )}

        {/* 提示文字 */}
        {!isPlaying && !gameOver && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="text-xs text-slate-400 tracking-wider">
              Press ENTER to play
            </span>
          </motion.div>
        )}

        {/* Game Over */}
        {gameOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/80"
          >
            {showCelebration ? (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                  className="text-2xl mb-2"
                >
                  🎉
                </motion.div>
                <p className="text-sm text-indigo-500 font-medium mb-1">New High Score!</p>
                <p className="text-lg text-slate-700 font-mono">{score}</p>
              </>
            ) : (
              <>
                <p className="text-sm text-slate-500 mb-1">Score: {score}</p>
                {score > 0 && score === highScore && (
                  <p className="text-[10px] text-amber-500 mb-1">New record!</p>
                )}
              </>
            )}
            <p className="text-xs text-slate-400 mt-2">Press ENTER to retry</p>
          </motion.div>
        )}
      </div>

      {/* 說明 */}
      <p className="text-[10px] text-slate-300 mt-2">
        a tiny distraction ✨
      </p>
    </motion.div>
  );
};
