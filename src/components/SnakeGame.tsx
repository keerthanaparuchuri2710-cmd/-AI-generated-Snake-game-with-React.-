import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Zap } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 16;
const INITIAL_SNAKE: Point[] = [
  { x: 8, y: 8 },
  { x: 8, y: 9 },
  { x: 8, y: 10 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };
const INITIAL_SPEED = 180;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 4, y: 4 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const newHead = {
          x: (prevSnake[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
          y: (prevSnake[0].y + direction.y + GRID_SIZE) % GRID_SIZE,
        };

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 1);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(gameInterval);
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Background with scan lines
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw Grid (Raw)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Food (Pixel Square)
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(
      food.x * cellSize + 2,
      food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );

    // Draw Snake (Blocks)
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : '#00cccc';
      
      const padding = 1;
      ctx.fillRect(
        segment.x * cellSize + padding,
        segment.y * cellSize + padding,
        cellSize - padding * 2,
        cellSize - padding * 2
      );
      
      if (isHead) {
        ctx.strokeStyle = '#ffffff';
        ctx.strokeRect(
          segment.x * cellSize + padding,
          segment.y * cellSize + padding,
          cellSize - padding * 2,
          cellSize - padding * 2
        );
      }
    });

    // Flickering effect
    if (Math.random() > 0.98) {
      ctx.fillStyle = 'rgba(255, 0, 255, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4 font-mono w-full">
      <div className="flex items-center justify-between w-full max-w-[320px] px-2 mb-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-zinc-500 tracking-widest leading-none">OBJECT_VALUE</span>
          <span className="text-2xl font-display text-white italic">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="text-[10px] text-zinc-500 tracking-widest leading-none">STATUS_LINK</span>
          <div className="flex items-center gap-2">
            <span className={gameOver ? "text-glitch-magenta" : "text-glitch-cyan"}>
              {gameOver ? "OFFLINE" : "ACTIVE"}
            </span>
            <div className={`w-2 h-2 rounded-full ${gameOver ? "bg-glitch-magenta animate-ping" : "bg-glitch-cyan shadow-[0_0_5px_#00ffff]"}`} />
          </div>
        </div>
      </div>

      <div className="relative p-1 bg-white/5 border-2 border-glitch-cyan/30">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="relative bg-black"
        />

        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10"
            >
              <div className="absolute inset-0 pointer-events-none opacity-20 screen-tear">
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-glitch-magenta shadow-[0_0_10px_#ff00ff]" />
              </div>

              {gameOver ? (
                <div className="text-center p-6 space-y-4">
                  <div className="flex justify-center">
                    <AlertTriangle className="w-12 h-12 text-glitch-magenta" />
                  </div>
                  <h2 className="text-3xl font-display text-glitch-magenta glitch-text">FATAL_ERROR</h2>
                  <p className="text-[10px] text-white/60 tracking-tighter uppercase mb-4">SEGMENTATION_FAULT: NODE_IDENTITY_LOST</p>
                  <button
                    onClick={resetGame}
                    className="w-full py-2 bg-glitch-magenta text-glitch-black font-display text-xs hover:bg-white transition-colors"
                  >
                    REBOOT_CORE
                  </button>
                </div>
              ) : (
                <div className="text-center p-6 space-y-4">
                  <h2 className="text-3xl font-display text-glitch-cyan glitch-text italic">HALT</h2>
                  <p className="text-[10px] text-white/60 tracking-tighter uppercase mb-4 underline decoration-glitch-cyan underline-offset-4">AWAITING_USER_INPUT_STREAMS</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="w-full py-2 bg-glitch-cyan text-glitch-black font-display text-xs hover:bg-white transition-colors"
                  >
                    RESUME_LINK
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2 text-[8px] text-zinc-600 uppercase font-bold tracking-[0.3em]">
        <Zap className="w-2 h-2" /> ARROW_VECTORS_REQUIRED <Zap className="w-2 h-2" />
      </div>
    </div>
  );
};
