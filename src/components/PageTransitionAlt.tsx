import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';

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
            animate={{ scale: 4 }}
            exit={{ scale: 0 }}
            transition={{
              duration: 1.5,
              ease: [0.85, 0, 0.15, 1],
            }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] w-screen h-screen origin-center"
          >
            <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary via-accent/40 to-primary overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)]">
              {/* Ethereal Gradient Layers */}
              <div className="absolute inset-0 bg-gradient-radial from-primary/60 via-primary to-primary opacity-90" />
              <div className="absolute inset-0 bg-gradient-conic from-accent/20 via-transparent to-accent/20" />
              
              {/* Concentric Animated Rings */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [0.8 + i * 0.15, 1 + i * 0.15, 0.8 + i * 0.15], 
                    opacity: [0, 0.4, 0],
                    rotate: i % 2 === 0 ? 360 : -360
                  }}
                  transition={{
                    duration: 3 + i * 0.2,
                    delay: i * 0.08,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 border-2 rounded-full"
                  style={{
                    borderColor: i % 2 === 0 ? 'var(--accent)' : 'var(--primary-foreground)',
                    margin: `${i * 4}%`,
                  }}
                />
              ))}

              {/* Pulsing Energy Waves */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={`wave-${i}`}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ 
                    scale: [0.5, 2.5],
                    opacity: [0.6, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: i * 0.4,
                    repeat: Infinity,
                    ease: 'easeOut'
                  }}
                  className="absolute inset-0 rounded-full border-4 border-accent/40"
                  style={{
                    filter: 'blur(2px)',
                  }}
                />
              ))}

              {/* Floating Magical Particles */}
              {[...Array(40)].map((_, i) => {
                const angle = (i * 360) / 40;
                const radius = 20 + (i % 5) * 10;
                
                return (
                  <motion.div
                    key={`particle-${i}`}
                    initial={{
                      opacity: 0,
                      scale: 0,
                      x: 0,
                      y: 0,
                    }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                      x: Math.cos((angle * Math.PI) / 180) * radius * 10,
                      y: Math.sin((angle * Math.PI) / 180) * radius * 10,
                    }}
                    transition={{
                      duration: 2 + Math.random(),
                      delay: 0.5 + (i * 0.03),
                      ease: 'easeOut',
                    }}
                    className="absolute top-1/2 left-1/2"
                  >
                    {i % 3 === 0 ? (
                      <Heart className="w-4 h-4 text-accent" fill="currentColor" />
                    ) : i % 3 === 1 ? (
                      <Star className="w-3 h-3 text-primary-foreground" fill="currentColor" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-accent" />
                    )}
                  </motion.div>
                );
              })}

              {/* Center Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-center relative"
                >
                  {/* Multi-layered Rotating Icons */}
                  {[0, 1, 2].map((layer) => (
                    <motion.div
                      key={layer}
                      animate={{ rotate: layer % 2 === 0 ? 360 : -360 }}
                      transition={{ 
                        duration: 8 + layer * 2, 
                        repeat: Infinity, 
                        ease: 'linear' 
                      }}
                      className="absolute inset-0"
                    >
                      {[...Array(6)].map((_, i) => {
                        const angle = (i * 360) / 6;
                        const distance = 60 + layer * 30;
                        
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
                                rotate: layer % 2 === 0 ? -360 : 360 
                              }}
                              transition={{ 
                                duration: 3, 
                                delay: i * 0.2,
                                repeat: Infinity 
                              }}
                            >
                              <Sparkles 
                                className={`${layer === 1 ? 'w-5 h-5' : 'w-4 h-4'} text-accent`} 
                              />
                            </motion.div>
                          </div>
                        );
                      })}
                    </motion.div>
                  ))}

                  {/* Main Centerpiece */}
                  <motion.div
                    animate={{
                      rotate: 360,
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ 
                      rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
                      scale: { duration: 2, repeat: Infinity }
                    }}
                    className="relative z-10"
                  >
                    <div className="w-40 h-40 rounded-full bg-primary-foreground/15 backdrop-blur-md flex items-center justify-center border-2 border-accent/30 shadow-2xl">
                      <Heart className="w-20 h-20 text-accent" fill="currentColor" />
                    </div>
                    
                    {/* Radial Glow */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.8, 1], 
                        opacity: [0.5, 0, 0.5] 
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-accent/40 blur-3xl"
                    />
                  </motion.div>

                  {/* Text Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-20 relative z-10"
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                      className="h-px w-48 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-6"
                    />
                    
                    <motion.p
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-primary-foreground script-font text-3xl mb-2"
                    >
                      Loading your story
                    </motion.p>

                    <div className="flex justify-center gap-2 mt-4">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ 
                            scale: [1, 2, 1], 
                            opacity: [0.3, 1, 0.3] 
                          }}
                          transition={{ 
                            duration: 1.5, 
                            delay: i * 0.15, 
                            repeat: Infinity 
                          }}
                          className="w-2 h-2 rounded-full bg-accent"
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Decorative Corner Mandalas */}
              {[
                { position: 'top-12 left-12', rotation: 0 },
                { position: 'top-12 right-12', rotation: 90 },
                { position: 'bottom-12 left-12', rotation: 270 },
                { position: 'bottom-12 right-12', rotation: 180 },
              ].map((corner, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.6, scale: 1, rotate: 360 }}
                  transition={{ duration: 2, delay: 0.3 + idx * 0.1 }}
                  className={`absolute ${corner.position} w-24 h-24`}
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full text-accent/60">
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1, rotate: corner.rotation }}
                      transition={{ duration: 1.5, delay: 0.4 + idx * 0.1 }}
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="15"
                      stroke="currentColor"
                      strokeWidth="1"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, delay: 0.5 + idx * 0.1 }}
                    />
                    {[...Array(8)].map((_, i) => (
                      <motion.line
                        key={i}
                        x1="50"
                        y1="50"
                        x2={50 + Math.cos((i * Math.PI) / 4) * 35}
                        y2={50 + Math.sin((i * Math.PI) / 4) * 35}
                        stroke="currentColor"
                        strokeWidth="1"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 + idx * 0.1 + i * 0.04 }}
                      />
                    ))}
                  </svg>
                </motion.div>
              ))}

              {/* Shimmer Effect */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute inset-0"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/10 to-transparent" />
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
