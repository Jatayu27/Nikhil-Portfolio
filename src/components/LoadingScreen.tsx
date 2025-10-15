import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onLoadingComplete, 1000);
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.1, 0],
                  scale: [0, 2, 4],
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.2,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="absolute rounded-full"
                style={{
                  width: '300px',
                  height: '300px',
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  background: `radial-gradient(circle, ${
                    i % 2 === 0 ? 'rgba(212, 165, 116, 0.1)' : 'rgba(232, 213, 213, 0.1)'
                  } 0%, transparent 70%)`,
                }}
              />
            ))}
          </div>

          {/* Center Content */}
          <div className="relative z-10 text-center px-6 max-w-2xl">
            {/* Logo/Brand Name with Letter Animation */}
            <div className="mb-12">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="overflow-hidden"
              >
                {['The', 'Art', 'of', 'the', 'Occasion'].map((word, wordIndex) => (
                  <motion.span
                    key={wordIndex}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: wordIndex * 0.1,
                      ease: [0.6, 0.01, 0.05, 0.95],
                    }}
                    className={`inline-block ${
                      wordIndex === 0 || wordIndex === 3 ? 'text-3xl' : 'script-font text-5xl'
                    } text-primary mr-3`}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* Animated Flourish */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
              className="w-48 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-12"
            />

            {/* Loading Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2, delay: 1, repeat: Infinity }}
              className="text-muted-foreground text-sm tracking-widest uppercase mb-8"
            >
              Crafting Your Experience
            </motion.p>

            {/* Progress Bar */}
            <div className="relative w-64 h-1 bg-muted rounded-full mx-auto overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent via-primary to-accent rounded-full"
              />
              
              {/* Shimmer Effect */}
              <motion.div
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </div>

            {/* Percentage */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-4 text-foreground/40 text-sm"
            >
              {Math.round(progress)}%
            </motion.div>
          </div>

          {/* Corner Ornaments */}
          {[
            { corner: 'top-left', rotate: 0 },
            { corner: 'top-right', rotate: 90 },
            { corner: 'bottom-right', rotate: 180 },
            { corner: 'bottom-left', rotate: 270 },
          ].map(({ corner, rotate }) => (
            <motion.div
              key={corner}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.3, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className={`absolute ${
                corner === 'top-left'
                  ? 'top-8 left-8'
                  : corner === 'top-right'
                  ? 'top-8 right-8'
                  : corner === 'bottom-right'
                  ? 'bottom-8 right-8'
                  : 'bottom-8 left-8'
              }`}
              style={{ rotate: `${rotate}deg` }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                  d="M0 0 L20 0 M0 0 L0 20"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-accent/40"
                />
                <circle cx="25" cy="25" r="2" fill="currentColor" className="text-accent/40" />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
