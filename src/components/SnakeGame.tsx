import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play } from 'lucide-react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Border collision
      if (
        newHead.x < 0 || 
        newHead.x >= GRID_SIZE || 
        newHead.y < 0 || 
        newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameOver(true);
        setIsPaused(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !gameOver) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, gameOver, moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 w-full max-w-md mx-auto" id="snake-container">
      <div className="flex justify-between w-full px-4 font-mono text-sm uppercase tracking-wider text-cyan-400">
        <div className="flex items-center gap-2">
          <span>Score:</span>
          <span className="text-xl font-bold text-white drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">{score}</span>
        </div>
        <div className="flex items-center gap-2">
          <Trophy size={16} className="text-yellow-400" />
          <span>Best:</span>
          <span className="text-xl font-bold text-white drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]">{highScore}</span>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="relative aspect-square w-full bg-black/80 border-2 border-cyan-500/50 rounded-lg overflow-hidden backdrop-blur-sm shadow-[0_0_20px_rgba(6,182,212,0.2)]"
        style={{ display: 'grid', gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {/* Draw Snake */}
        {snake.map((segment, i) => (
          <div 
            key={`${segment.x}-${segment.y}-${i}`}
            className={`
              ${i === 0 ? 'bg-cyan-400 z-10 shadow-[0_0_10px_rgba(34,211,238,1)]' : 'bg-cyan-600/80'}
              transition-all duration-150 rounded-sm
            `}
            style={{ 
              gridColumnStart: segment.x + 1, 
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Draw Food */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="bg-magenta-500 drop-shadow-[0_0_8px_rgba(236,72,153,1)] rounded-full m-1"
          style={{ 
            gridColumnStart: food.x + 1, 
            gridRowStart: food.y + 1,
            backgroundColor: '#ec4899'
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {gameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20"
            >
              <h2 className="text-4xl font-bold text-red-500 mb-4 tracking-tighter drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]">GAME OVER</h2>
              <button 
                onClick={resetGame}
                className="group flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-full transition-all hover:scale-105 active:scale-95"
              >
                <RotateCcw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
                PLAY AGAIN
              </button>
            </motion.div>
          )}

          {isPaused && !gameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] z-20 cursor-pointer"
              onClick={() => setIsPaused(false)}
            >
              <div className="bg-cyan-500/20 p-6 rounded-full border border-cyan-400/50 animate-pulse">
                <Play size={48} className="text-cyan-400 fill-cyan-400" />
              </div>
              <p className="mt-4 text-cyan-400 font-mono text-sm tracking-[0.2em]">PRESS SPACE OR CLICK TO START</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full px-2">
        <div className="text-[10px] uppercase text-cyan-500/60 font-mono flex flex-col gap-1 items-center justify-center border border-cyan-500/20 rounded p-2">
           <span className="text-white mb-1">CONTROLS</span>
           <span>ARRORS : MOVE</span>
           <span>SPACE : PAUSE</span>
        </div>
        <div className="text-[10px] uppercase text-cyan-500/60 font-mono flex flex-col gap-1 items-center justify-center border border-cyan-500/20 rounded p-2">
           <span className="text-white mb-1">INFO</span>
           <span>GRID: 20X20</span>
           <span>SPEED: REACTIVE</span>
        </div>
      </div>
    </div>
  );
};
