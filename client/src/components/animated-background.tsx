import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const TreeIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M12 22V16M12 16L8 12H16L12 16ZM12 16L6 8H18L12 16ZM12 16L4 4H20L12 16Z" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

const trees = [
  { id: 1, top: '20%', left: '10%', delay: 0, size: 2 },
  { id: 2, top: '60%', left: '20%', delay: 1, size: 1.5 },
  { id: 3, top: '40%', right: '15%', delay: 2, size: 2.2 },
  { id: 4, top: '70%', right: '30%', delay: 3, size: 1.8 },
  { id: 5, top: '30%', left: '60%', delay: 4, size: 1.6 },
  { id: 6, top: '80%', left: '70%', delay: 2.5, size: 1.9 },
  { id: 7, top: '15%', right: '45%', delay: 3.5, size: 1.4 },
  { id: 8, top: '85%', left: '40%', delay: 1.5, size: 2.1 },
];

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Request notification permission for medication reminders
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  return (
    <div 
      ref={containerRef}
      className="tree-background fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-30"
    >
      {trees.map((tree) => (
        <motion.div
          key={tree.id}
          className="absolute text-primary"
          style={{
            top: tree.top,
            left: tree.left,
            right: tree.right,
            fontSize: `${tree.size}rem`,
            filter: 'drop-shadow(0 0 8px hsl(158 64% 52%))',
          }}
          animate={{
            x: [0, 10, -10, 0],
            rotate: [0, 2, -2, 0],
            filter: [
              'drop-shadow(0 0 8px hsl(158 64% 52%))',
              'drop-shadow(0 0 12px hsl(158 64% 62%))',
              'drop-shadow(0 0 12px hsl(158 64% 62%))',
              'drop-shadow(0 0 8px hsl(158 64% 52%))',
            ],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: tree.delay,
          }}
        >
          <TreeIcon className="w-full h-full" />
        </motion.div>
      ))}
      
      {/* Additional floating particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-primary/40 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 0.8, 0.4],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 4,
          }}
        />
      ))}
    </div>
  );
}
