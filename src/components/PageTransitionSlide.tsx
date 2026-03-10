import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';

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
            duration: 1.4,
            ease: [0.85, 0, 0.15, 1],
          }}
          className="fixed inset-0 z-[100] bg-gradient-to-br from-primary via-accent/30 to-primary overflow-hidden"
        >
          {/* Animated Gradient Layers */}
          <motion.div
            animate={{
              background: [
                'linear-gradient(135deg, var(--primary) 0%, var(--accent) 50%, var(--primary) 100%)',
                'linear-gradient(135deg, var(--primary) 20%, var(--accent) 70%, var(--primary) 120%)',
                'linear-gradient(135deg, var(--primary) 0%, var(--accent) 50%, var(--primary) 100%)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 opacity-60"
          />

          {/* Dynamic Wave Patterns */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: '-100%', rotate: 0, opacity: 0 }}
                animate={{
                  x: '100%',
                  rotate: 360,
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: i * 0.2,
                }}
                className="absolute h-px bg-gradient-to-r from-transparent via-primary-foreground/40 to-transparent"
                style={{
                  top: `${6 + i * 6}%`,
                  width: '200%',
                }}
              />
            ))}
          </div>

          {/* Floating 3D-like Geometric Shapes */}
          {[...Array(12)].map((_, i) => {
            const size = 40 + Math.random() * 80;
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            
            return (
              <motion.div
                key={`shape-${i}`}
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: `${startX}vw`,
                  y: `${startY}vh`,
                  rotate: 0,
                }}
                animate={{
                  opacity: [0, 0.4, 0],
                  scale: [0, 1, 0],
                  x: [`${startX}vw`, `${(startX + 30) % 100}vw`],
                  y: [`${startY}vh`, `${(startY - 30 + 100) % 100}vh`],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  delay: i * 0.15,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-lg border-2 border-accent/40 backdrop-blur-sm"
                style={{
                  width: size,
                  height: size,
                  background: 'linear-gradient(135deg, var(--accent)/10, transparent)',
                }}
              />
            );
          })}

          {/* Cascading Particles */}
          {[...Array(30)].map((_, i) => {
            const delay = i * 0.05;
            const duration = 2 + Math.random();
            
            return (
              <motion.div
                key={`cascade-${i}`}
                initial={{
                  opacity: 0,
                  y: -50,
                  x: `${Math.random() * 100}vw`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  y: '110vh',
                  rotate: [0, 360],
                }}
                transition={{
                  duration,
                  delay,
                  ease: 'easeIn',
                }}
                className="absolute"
              >
                {i % 3 === 0 ? (
                  <Heart className="w-5 h-5 text-accent" fill="currentColor" />
                ) : i % 3 === 1 ? (
                  <Star className="w-4 h-4 text-primary-foreground" fill="currentColor" />
                ) : (
                  <Sparkles className="w-5 h-5 text-accent" />
                )}
              </motion.div>
            );
          })}

          {/* Center Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.6 }}
              className="text-center relative z-10"
            >
              {/* Orbiting Ring System */}
              {[0, 1, 2].map((ring) => (
                <motion.div
                  key={ring}
                  animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
                  transition={{
                    duration: 8 + ring * 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="absolute inset-0"
                >
                  {[...Array(6)].map((_, i) => {
                    const angle = (i * 360) / 6;
                    const distance = 80 + ring * 35;
                    
                    return (
                      <div
                        key={i}
                        className="absolute"
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${distance}px)`,
                        }}
                      >
                        <motion.div
                          animate={{
                            scale: [1, 1.5, 1],
                            rotate: ring % 2 === 0 ? -360 : 360,
                          }}
                          transition={{
                            duration: 3,
                            delay: i * 0.1,
                            repeat: Infinity,
                          }}
                        >
                          <div className={`${ring === 1 ? 'w-3 h-3' : 'w-2 h-2'} rounded-full bg-accent shadow-lg`} />
                        </motion.div>
                      </div>
                    );
                  })}
                </motion.div>
              ))}

              {/* Main Logo Animation */}
              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mb-10 relative"
              >
                <div className="relative inline-block">
                  <Sparkles className="w-32 h-32 text-accent relative z-10" />
                  
                  {/* Multi-layer Glow */}
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.6, 0, 0.6],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 blur-2xl bg-accent rounded-full"
                  />
                  <motion.div
                    animate={{
                      scale: [1, 2, 1],
                      opacity: [0.4, 0, 0.4],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="absolute inset-0 blur-3xl bg-primary-foreground/50 rounded-full"
                  />
                </div>
              </motion.div>

              {/* Elegant Lines */}
              <div className="space-y-4 mb-8">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.3 + i * 0.1,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      repeatDelay: 1,
                    }}
                    className={`h-px mx-auto origin-center ${
                      i === 1 ? 'w-56' : 'w-48'
                    }`}
                    style={{
                      background: `linear-gradient(to right, transparent, ${
                        i === 1 ? 'var(--accent)' : 'var(--primary-foreground)'
                      }, transparent)`,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </div>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.p
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-primary-foreground script-font text-4xl mb-4"
                >
                  Creating magic
                </motion.p>

                <div className="flex justify-center gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.4, 1, 0.4],
                      }}
                      transition={{
                        duration: 1.2,
                        delay: i * 0.2,
                        repeat: Infinity,
                      }}
                      className="w-2.5 h-2.5 rounded-full bg-accent"
                    />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Decorative Corners with Animation */}
          {[
            { corner: 'top-left', x: 'left-6', y: 'top-6', rotation: 0 },
            { corner: 'top-right', x: 'right-6', y: 'top-6', rotation: 90 },
            { corner: 'bottom-left', x: 'left-6', y: 'bottom-6', rotation: 270 },
            { corner: 'bottom-right', x: 'right-6', y: 'bottom-6', rotation: 180 },
          ].map(({ corner, x, y, rotation }, idx) => (
            <motion.div
              key={corner}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.7, scale: 1, rotate: rotation + 360 }}
              transition={{ duration: 1.5, delay: 0.2 + idx * 0.1 }}
              className={`absolute ${x} ${y} w-28 h-28`}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-accent/50">
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.4 + idx * 0.1 }}
                  d={
                    corner.includes('top')
                      ? corner.includes('left')
                        ? 'M 0 35 L 0 0 L 35 0'
                        : 'M 65 0 L 100 0 L 100 35'
                      : corner.includes('left')
                      ? 'M 0 65 L 0 100 L 35 100'
                      : 'M 65 100 L 100 100 L 100 65'
                  }
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  initial={{ pathLength: 0, rotate: 0 }}
                  animate={{
                    pathLength: 1,
                    rotate: 360,
                  }}
                  transition={{
                    pathLength: { duration: 1, delay: 0.5 + idx * 0.1 },
                    rotate: { duration: 8, repeat: Infinity, ease: 'linear' },
                  }}
                />
                {[...Array(4)].map((_, i) => (
                  <motion.line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={50 + Math.cos((i * Math.PI) / 2) * 25}
                    y2={50 + Math.sin((i * Math.PI) / 2) * 25}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 + i * 0.05 }}
                  />
                ))}
              </svg>
            </motion.div>
          ))}

          {/* Radial Sweeps */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={`sweep-${i}`}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{
                opacity: [0, 0.25, 0],
                scaleX: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                delay: 0.3 + i * 0.25,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="absolute top-1/2 left-1/2 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
              style={{
                width: '70vw',
                transformOrigin: 'center',
                transform: `translate(-50%, -50%) rotate(${i * 36}deg)`,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
