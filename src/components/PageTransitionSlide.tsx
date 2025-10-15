import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface PageTransitionSlideProps {
  isTransitioning: boolean;
}

export function PageTransitionSlide({ isTransitioning }: PageTransitionSlideProps) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{
            duration: 0.8,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[100] bg-gradient-to-b from-primary via-primary to-accent overflow-hidden"
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: '-100%', rotate: 0 }}
                animate={{ x: '100%', rotate: 360 }}
                transition={{
                  duration: 3 + i * 1.5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute h-px bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent"
                style={{
                  top: `${10 + i * 10}%`,
                  width: '200%',
                }}
              />
            ))}
          </div>

          {/* Center Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Logo Animation */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mb-6"
              >
                <Sparkles className="w-24 h-24 text-primary-foreground mx-auto" />
              </motion.div>

              {/* Animated Lines */}
              <div className="space-y-3 mb-6">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.2 + i * 0.1,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    }}
                    className="h-px w-48 mx-auto origin-center"
                    style={{
                      background: `linear-gradient(to right, transparent, ${
                        i === 1 ? 'var(--accent)' : 'var(--primary-foreground)'
                      }, transparent)`,
                      opacity: 0.6,
                    }}
                  />
                ))}
              </div>

              {/* Text */}
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-primary-foreground script-font text-3xl"
              >
                Loading...
              </motion.div>
            </motion.div>
          </div>

          {/* Decorative Corners */}
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner) => (
            <motion.div
              key={corner}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.6, scale: 1 }}
              className={`absolute ${corner.replace('-', ' ')}-8 w-20 h-20`}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-primary-foreground/30">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  d={
                    corner.includes('top')
                      ? corner.includes('left')
                        ? 'M 0 30 L 0 0 L 30 0'
                        : 'M 70 0 L 100 0 L 100 30'
                      : corner.includes('left')
                      ? 'M 0 70 L 0 100 L 30 100'
                      : 'M 70 100 L 100 100 L 100 70'
                  }
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
