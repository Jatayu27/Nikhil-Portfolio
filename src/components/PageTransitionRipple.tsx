import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';

interface PageTransitionRippleProps {
  isTransitioning: boolean;
}

export function PageTransitionRipple({ isTransitioning }: PageTransitionRippleProps) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <div className="fixed inset-0 z-[100] overflow-hidden pointer-events-none">
          {/* Multiple Ripple Waves with Varying Speeds */}
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={`ripple-${i}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 4, opacity: [0, 0.9, 0] }}
              transition={{
                duration: 2 + i * 0.2,
                delay: i * 0.12,
                ease: [0.85, 0, 0.15, 1],
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square w-screen origin-center"
            >
              <div
                className={`w-full h-full rounded-full border-${i % 2 === 0 ? '4' : '3'}`}
                style={{
                  borderColor: i % 3 === 0 ? 'var(--accent)' : i % 3 === 1 ? 'var(--primary)' : 'var(--primary-foreground)',
                  opacity: 0.4 - i * 0.03,
                  boxShadow: `0 0 ${20 + i * 10}px ${i % 2 === 0 ? 'var(--accent)' : 'var(--primary)'}/30`,
                }}
              />
            </motion.div>
          ))}

          {/* Main Background with Gradient Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-gradient-to-br from-primary/98 via-accent/40 to-primary/98 backdrop-blur-sm"
          >
            {/* Animated Radial Gradient */}
            <motion.div
              animate={{
                background: [
                  'radial-gradient(circle at 50% 50%, var(--accent)/20 0%, transparent 60%)',
                  'radial-gradient(circle at 60% 40%, var(--accent)/20 0%, transparent 60%)',
                  'radial-gradient(circle at 40% 60%, var(--accent)/20 0%, transparent 60%)',
                  'radial-gradient(circle at 50% 50%, var(--accent)/20 0%, transparent 60%)',
                ],
              }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute inset-0"
            />

            {/* Concentric Pattern */}
            <div className="absolute inset-0 opacity-15">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={`circle-${i}`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 0.25 }}
                  transition={{ duration: 1, delay: i * 0.04 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-foreground"
                  style={{
                    width: `${(i + 1) * 90}px`,
                    height: `${(i + 1) * 90}px`,
                  }}
                />
              ))}
            </div>

            {/* Explosive Particle Effects */}
            {[...Array(50)].map((_, i) => {
              const angle = (i * 360) / 50;
              const distance = 80 + Math.random() * 250;
              const size = 3 + Math.random() * 5;
              
              return (
                <motion.div
                  key={`particle-${i}`}
                  initial={{
                    opacity: 0,
                    x: 0,
                    y: 0,
                    scale: 0,
                  }}
                  animate={{
                    opacity: [0, 1, 0.8, 0],
                    x: Math.cos((angle * Math.PI) / 180) * distance,
                    y: Math.sin((angle * Math.PI) / 180) * distance,
                    scale: [0, 1.5, 1, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    delay: 0.4 + (i * 0.015),
                    ease: 'easeOut',
                  }}
                  className="absolute top-1/2 left-1/2 rounded-full bg-accent"
                  style={{
                    width: size,
                    height: size,
                    boxShadow: `0 0 ${size * 2}px var(--accent)`,
                  }}
                />
              );
            })}

            {/* Floating Elements */}
            {[...Array(15)].map((_, i) => {
              const angle = (i * 360) / 15;
              const distance = 150;
              
              return (
                <motion.div
                  key={`float-${i}`}
                  initial={{
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.2, 0],
                    x: [
                      0,
                      Math.cos((angle * Math.PI) / 180) * distance,
                      Math.cos((angle * Math.PI) / 180) * (distance + 100),
                    ],
                    y: [
                      0,
                      Math.sin((angle * Math.PI) / 180) * distance,
                      Math.sin((angle * Math.PI) / 180) * (distance + 100),
                    ],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 2,
                    delay: 0.6 + (i * 0.08),
                    ease: 'easeOut',
                  }}
                  className="absolute top-1/2 left-1/2"
                >
                  {i % 3 === 0 ? (
                    <Heart className="w-6 h-6 text-accent" fill="currentColor" />
                  ) : i % 3 === 1 ? (
                    <Star className="w-5 h-5 text-primary-foreground" fill="currentColor" />
                  ) : (
                    <Sparkles className="w-6 h-6 text-accent" />
                  )}
                </motion.div>
              );
            })}

            {/* Center Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-center relative"
              >
                {/* Orbital System */}
                {[0, 1, 2, 3].map((orbit) => (
                  <motion.div
                    key={`orbit-${orbit}`}
                    animate={{ rotate: orbit % 2 === 0 ? 360 : -360 }}
                    transition={{
                      duration: 6 + orbit * 2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-0"
                    style={{ transformOrigin: 'center' }}
                  >
                    {[...Array(8)].map((_, i) => {
                      const angle = (i * 360) / 8;
                      const radius = 70 + orbit * 40;
                      
                      return (
                        <div
                          key={i}
                          className="absolute"
                          style={{
                            left: '50%',
                            top: '50%',
                            transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`,
                          }}
                        >
                          <motion.div
                            animate={{
                              scale: [1, 1.6, 1],
                              rotate: orbit % 2 === 0 ? -360 : 360,
                            }}
                            transition={{
                              duration: 3,
                              delay: i * 0.1,
                              repeat: Infinity,
                            }}
                          >
                            <Sparkles 
                              className={`${orbit === 1 ? 'w-6 h-6' : orbit === 2 ? 'w-5 h-5' : 'w-4 h-4'} text-accent`} 
                            />
                          </motion.div>
                        </div>
                      );
                    })}
                  </motion.div>
                ))}

                {/* Pulsing Energy Core */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={`pulse-${i}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                      scale: [0.8, 2.5, 3],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      delay: i * 0.4,
                      repeat: Infinity,
                    }}
                    className="absolute inset-0 rounded-full border-2 border-accent"
                    style={{
                      width: '200px',
                      height: '200px',
                      margin: '-100px',
                      left: '50%',
                      top: '50%',
                      filter: 'blur(1px)',
                    }}
                  />
                ))}

                {/* Main Centerpiece */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 360],
                  }}
                  transition={{
                    scale: { duration: 2.5, repeat: Infinity },
                    rotate: { duration: 5, repeat: Infinity, ease: 'linear' },
                  }}
                  className="relative z-10 inline-flex items-center justify-center"
                >
                  <div className="relative w-36 h-36 rounded-full bg-primary-foreground/10 backdrop-blur-md border-4 border-accent/40 flex items-center justify-center shadow-2xl">
                    <Sparkles className="w-20 h-20 text-accent" />
                    
                    {/* Multi-layer Glows */}
                    <motion.div
                      animate={{
                        scale: [1, 2, 1],
                        opacity: [0.7, 0, 0.7],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-accent/40 blur-2xl"
                    />
                    <motion.div
                      animate={{
                        scale: [1, 2.5, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                      className="absolute inset-0 rounded-full bg-accent/30 blur-3xl"
                    />
                    <motion.div
                      animate={{
                        scale: [1, 3, 1],
                        opacity: [0.3, 0, 0.3],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                      className="absolute inset-0 rounded-full bg-primary-foreground/20 blur-[50px]"
                    />
                  </div>
                </motion.div>

                {/* Loading Text */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-16 relative z-10"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                    className="h-px w-56 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-6"
                  />
                  
                  <motion.p
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-primary-foreground script-font text-4xl mb-2"
                  >
                    Creating magic
                  </motion.p>

                  <div className="flex justify-center gap-2 mt-6">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        animate={{
                          scale: [1, 2, 1],
                          opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                          duration: 1.2,
                          delay: i * 0.15,
                          repeat: Infinity,
                        }}
                        className="w-2.5 h-2.5 rounded-full bg-accent"
                        style={{
                          boxShadow: '0 0 10px var(--accent)',
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Radial Sweep Lines */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={`line-${i}`}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{
                  opacity: [0, 0.4, 0],
                  scaleX: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  delay: 0.3 + i * 0.15,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
                className="absolute top-1/2 left-1/2 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
                style={{
                  width: '65vw',
                  transformOrigin: 'center',
                  transform: `translate(-50%, -50%) rotate(${i * 30}deg)`,
                }}
              />
            ))}

            {/* Corner Decorative Elements */}
            {[
              { corner: 'top-left', x: 'left-8', y: 'top-8' },
              { corner: 'top-right', x: 'right-8', y: 'top-8' },
              { corner: 'bottom-left', x: 'left-8', y: 'bottom-8' },
              { corner: 'bottom-right', x: 'right-8', y: 'bottom-8' },
            ].map(({ corner, x, y }, idx) => (
              <motion.div
                key={corner}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.6, scale: 1, rotate: 360 }}
                transition={{ duration: 1.5, delay: 0.3 + idx * 0.1 }}
                className={`absolute ${x} ${y} w-28 h-28`}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full text-accent/50">
                  {[...Array(5)].map((_, i) => (
                    <motion.circle
                      key={i}
                      cx="50"
                      cy="50"
                      r={15 + i * 8}
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{
                        pathLength: 1,
                        rotate: i % 2 === 0 ? 360 : -360,
                      }}
                      transition={{
                        pathLength: { duration: 1, delay: 0.4 + idx * 0.1 + i * 0.05 },
                        rotate: { duration: 8 + i * 2, repeat: Infinity, ease: 'linear' },
                      }}
                    />
                  ))}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="4"
                    fill="currentColor"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [1, 0.5, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </svg>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
