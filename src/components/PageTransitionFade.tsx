import { motion, AnimatePresence } from 'motion/react';
import { Heart, Star, Sparkles } from 'lucide-react';

interface PageTransitionFadeProps {
  isTransitioning: boolean;
}

export function PageTransitionFade({ isTransitioning }: PageTransitionFadeProps) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Multi-layer Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent/30 to-primary" />
          
          <motion.div
            animate={{
              background: [
                'radial-gradient(circle at 30% 50%, var(--accent)/30, transparent 70%)',
                'radial-gradient(circle at 70% 50%, var(--accent)/30, transparent 70%)',
                'radial-gradient(circle at 30% 50%, var(--accent)/30, transparent 70%)',
              ],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute inset-0"
          />

          {/* Floating Hearts - Multiple Waves */}
          {[...Array(25)].map((_, i) => {
            const startX = Math.random() * 100;
            const endX = startX + (Math.random() * 40 - 20);
            const size = 14 + Math.random() * 28;
            const duration = 3 + Math.random() * 3;
            const delay = Math.random() * 1;
            
            return (
              <motion.div
                key={`heart-${i}`}
                initial={{
                  opacity: 0,
                  x: `${startX}vw`,
                  y: '110vh',
                  scale: 0,
                  rotate: 0,
                }}
                animate={{
                  opacity: [0, 0.8, 0.8, 0],
                  y: '-10vh',
                  x: `${endX}vw`,
                  scale: [0, 1, 1, 0.5],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration,
                  delay,
                  ease: 'easeOut',
                }}
                className="absolute"
              >
                <Heart
                  className="text-accent drop-shadow-lg"
                  fill="currentColor"
                  size={size}
                  style={{
                    filter: 'drop-shadow(0 0 10px var(--accent))',
                  }}
                />
              </motion.div>
            );
          })}

          {/* Rising Stars */}
          {[...Array(30)].map((_, i) => {
            const startX = Math.random() * 100;
            const endX = startX + (Math.random() * 30 - 15);
            const size = 10 + Math.random() * 20;
            const duration = 3.5 + Math.random() * 2.5;
            const delay = Math.random() * 0.8;
            
            return (
              <motion.div
                key={`star-${i}`}
                initial={{
                  opacity: 0,
                  x: `${startX}vw`,
                  y: '-10vh',
                  scale: 0,
                  rotate: 0,
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: '110vh',
                  x: `${endX}vw`,
                  scale: [0, 1, 1, 0.3],
                  rotate: [0, 240, 480],
                }}
                transition={{
                  duration,
                  delay,
                  ease: 'linear',
                }}
                className="absolute"
              >
                <Star
                  className="text-primary-foreground drop-shadow-md"
                  fill="currentColor"
                  size={size}
                  style={{
                    filter: 'drop-shadow(0 0 8px var(--primary-foreground))',
                  }}
                />
              </motion.div>
            );
          })}

          {/* Sparkle Bursts */}
          {[...Array(20)].map((_, i) => {
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = 12 + Math.random() * 24;
            
            return (
              <motion.div
                key={`sparkle-${i}`}
                initial={{
                  opacity: 0,
                  scale: 0,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                  rotate: [0, 180],
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  delay: 0.5 + Math.random() * 0.5,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 2,
                }}
                className="absolute"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              >
                <Sparkles
                  className="text-accent"
                  size={size}
                  style={{
                    filter: 'drop-shadow(0 0 12px var(--accent))',
                  }}
                />
              </motion.div>
            );
          })}

          {/* Center Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center relative"
            >
              {/* Pulsing Rings */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{
                    scale: [0.5, 2, 2.5],
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.4,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 border-2 border-accent rounded-full blur-sm"
                  style={{
                    width: '250px',
                    height: '250px',
                    margin: '-125px',
                    left: '50%',
                    top: '50%',
                  }}
                />
              ))}

              {/* Orbiting Hearts */}
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const angle = (i * 360) / 6;
                
                return (
                  <motion.div
                    key={`orbit-${i}`}
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 12,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: i * 0.3,
                    }}
                    className="absolute inset-0"
                    style={{ transformOrigin: 'center' }}
                  >
                    <div
                      className="absolute"
                      style={{
                        left: '50%',
                        top: '50%',
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-100px)`,
                      }}
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.4, 1],
                          rotate: -360,
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                        }}
                      >
                        <Heart className="w-6 h-6 text-accent" fill="currentColor" />
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Center Heart with Effects */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  rotate: { duration: 4, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2, repeat: Infinity },
                }}
                className="relative z-10 inline-block"
              >
                <div className="relative">
                  <Heart className="w-36 h-36 text-accent relative z-10" fill="currentColor" />
                  
                  {/* Multi-layer Glows */}
                  <motion.div
                    animate={{
                      scale: [1, 1.6, 1],
                      opacity: [0.7, 0, 0.7],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 blur-2xl bg-accent rounded-full"
                  />
                  <motion.div
                    animate={{
                      scale: [1, 2, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                    className="absolute inset-0 blur-3xl bg-accent/60 rounded-full"
                  />
                  <motion.div
                    animate={{
                      scale: [1, 2.5, 1],
                      opacity: [0.3, 0, 0.3],
                    }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                    className="absolute inset-0 blur-[60px] bg-primary-foreground/40 rounded-full"
                  />
                </div>
              </motion.div>

              {/* Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-12 text-primary-foreground script-font text-4xl relative z-10"
              >
                Loading your dream...
              </motion.p>

              {/* Animated Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.8, 1],
                      opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.2,
                      repeat: Infinity,
                    }}
                    className="w-2.5 h-2.5 rounded-full bg-accent shadow-lg"
                    style={{
                      boxShadow: '0 0 12px var(--accent)',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Decorative Corners */}
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner, idx) => (
            <motion.div
              key={corner}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.5, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 + idx * 0.1 }}
              className={`absolute ${
                corner.includes('top') ? 'top-8' : 'bottom-8'
              } ${corner.includes('left') ? 'left-8' : 'right-8'} w-32 h-32`}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-accent/40">
                <motion.circle
                  cx="50"
                  cy="50"
                  r="30"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1, rotate: 360 }}
                  transition={{
                    pathLength: { duration: 1.5, delay: 0.4 + idx * 0.1 },
                    rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                  }}
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="20"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1, rotate: -360 }}
                  transition={{
                    pathLength: { duration: 1.2, delay: 0.5 + idx * 0.1 },
                    rotate: { duration: 8, repeat: Infinity, ease: 'linear' },
                  }}
                />
                {[...Array(8)].map((_, i) => {
                  const angle = (i * 360) / 8;
                  return (
                    <motion.g key={i}>
                      <motion.line
                        x1="50"
                        y1="50"
                        x2={50 + Math.cos((angle * Math.PI) / 180) * 35}
                        y2={50 + Math.sin((angle * Math.PI) / 180) * 35}
                        stroke="currentColor"
                        strokeWidth="1"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 + i * 0.04 }}
                      />
                      <motion.circle
                        cx={50 + Math.cos((angle * Math.PI) / 180) * 35}
                        cy={50 + Math.sin((angle * Math.PI) / 180) * 35}
                        r="2"
                        fill="currentColor"
                        initial={{ scale: 0 }}
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{
                          duration: 1.5,
                          delay: 0.7 + idx * 0.1 + i * 0.05,
                          repeat: Infinity,
                        }}
                      />
                    </motion.g>
                  );
                })}
              </svg>
            </motion.div>
          ))}

          {/* Gradient Overlay Animation */}
          <motion.div
            animate={{
              opacity: [0, 0.2, 0],
              background: [
                'linear-gradient(45deg, transparent, var(--accent)/20, transparent)',
                'linear-gradient(135deg, transparent, var(--accent)/20, transparent)',
                'linear-gradient(225deg, transparent, var(--accent)/20, transparent)',
                'linear-gradient(315deg, transparent, var(--accent)/20, transparent)',
                'linear-gradient(45deg, transparent, var(--accent)/20, transparent)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 pointer-events-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
