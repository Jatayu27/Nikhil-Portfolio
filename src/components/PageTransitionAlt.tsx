import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface PageTransitionAltProps {
  isTransitioning: boolean;
}

export function PageTransitionAlt({ isTransitioning }: PageTransitionAltProps) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <>
          {/* Iris/Circle Wipe Transition */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 3 }}
            exit={{ scale: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] w-screen h-screen origin-center"
          >
            <div className="relative w-full h-full rounded-full bg-primary overflow-hidden shadow-2xl">
              {/* Radial Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-radial from-primary/80 via-primary to-primary" />
              
              {/* Animated Rings */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1 + i * 0.2, opacity: [0, 0.3, 0] }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.1,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 border-2 border-accent rounded-full"
                  style={{
                    transform: `scale(${1 + i * 0.2})`,
                  }}
                />
              ))}

              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles className="w-20 h-20 text-accent mx-auto mb-4" />
                  </motion.div>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="h-px w-32 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
