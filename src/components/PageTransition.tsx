import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Star } from 'lucide-react';

interface PageTransitionProps {
  isTransitioning: boolean;
}

export function PageTransition({ isTransitioning }: PageTransitionProps) {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <div className="fixed inset-0 z-[100] pointer-events-none">
          {/* Left Curtain */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{
              duration: 1.8,
              ease: [0.85, 0, 0.15, 1],
            }}
            className="absolute top-0 left-0 bottom-0 w-1/2 bg-gradient-to-r from-primary via-primary to-primary/95 shadow-2xl overflow-hidden"
          >
            {/* Luxurious Fabric Texture */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 opacity-30 bg-gradient-to-b from-transparent via-primary-foreground/5 to-transparent" />
              {[...Array(40)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0 }}
                  animate={{
                    x: [0, -15, 15, 0],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 4,
                    delay: i * 0.03,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-0 bottom-0 w-px bg-primary-foreground"
                  style={{ left: `${i * 2.5}%` }}
                />
              ))}
            </div>

            {/* Golden Ornamental Border */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-2"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-accent via-accent to-accent/50" />
              <motion.div
                animate={{ y: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-foreground/60 to-transparent h-40"
              />
            </motion.div>

            {/* Cascading Particles */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={`particle-left-${i}`}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.8, 0],
                  scale: [0, 1.5, 0],
                  x: [0, Math.random() * 100 - 50],
                  y: [100, -100],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 1,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 80}%`,
                  bottom: 0,
                }}
              >
                {i % 3 === 0 ? (
                  <Heart className="w-5 h-5 text-accent" fill="currentColor" />
                ) : i % 3 === 1 ? (
                  <Star className="w-4 h-4 text-primary-foreground" fill="currentColor" />
                ) : (
                  <Sparkles className="w-5 h-5 text-accent" />
                )}
              </motion.div>
            ))}

            {/* Elegant Corner Ornaments */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 360 }}
              transition={{ duration: 2, delay: 0.5, ease: 'easeOut' }}
              className="absolute top-8 right-8"
            >
              <svg width="80" height="80" viewBox="0 0 80 80" className="text-accent">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="6"
                  fill="currentColor"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <motion.g key={i}>
                    <motion.line
                      x1="40"
                      y1="40"
                      x2={40 + Math.cos((angle * Math.PI) / 180) * 20}
                      y2={40 + Math.sin((angle * Math.PI) / 180) * 20}
                      stroke="currentColor"
                      strokeWidth="2"
                      opacity="0.6"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
                    />
                    <motion.circle
                      cx={40 + Math.cos((angle * Math.PI) / 180) * 20}
                      cy={40 + Math.sin((angle * Math.PI) / 180) * 20}
                      r="3"
                      fill="currentColor"
                      opacity="0.8"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
                    />
                  </motion.g>
                ))}
              </svg>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: -360 }}
              transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
              className="absolute bottom-8 right-8"
            >
              <svg width="80" height="80" viewBox="0 0 80 80" className="text-accent">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="6"
                  fill="currentColor"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2.5, delay: 0.5, repeat: Infinity }}
                />
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <motion.line
                    key={i}
                    x1="40"
                    y1="40"
                    x2={40 + Math.cos((angle * Math.PI) / 180) * 25}
                    y2={40 + Math.sin((angle * Math.PI) / 180) * 25}
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.7"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.5, delay: i * 0.2, repeat: Infinity }}
                  />
                ))}
              </svg>
            </motion.div>
          </motion.div>

          {/* Right Curtain */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 1.8,
              ease: [0.85, 0, 0.15, 1],
            }}
            className="absolute top-0 right-0 bottom-0 w-1/2 bg-gradient-to-l from-primary via-primary to-primary/95 shadow-2xl overflow-hidden"
          >
            {/* Luxurious Fabric Texture */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 opacity-30 bg-gradient-to-b from-transparent via-primary-foreground/5 to-transparent" />
              {[...Array(40)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0 }}
                  animate={{
                    x: [0, 15, -15, 0],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 4,
                    delay: i * 0.03,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-0 bottom-0 w-px bg-primary-foreground"
                  style={{ left: `${i * 2.5}%` }}
                />
              ))}
            </div>

            {/* Golden Ornamental Border */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="absolute left-0 top-0 bottom-0 w-2"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-accent via-accent to-accent/50" />
              <motion.div
                animate={{ y: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-foreground/60 to-transparent h-40"
              />
            </motion.div>

            {/* Cascading Particles */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={`particle-right-${i}`}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.8, 0],
                  scale: [0, 1.5, 0],
                  x: [0, Math.random() * 100 - 50],
                  y: [100, -100],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 1,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  right: `${Math.random() * 80}%`,
                  bottom: 0,
                }}
              >
                {i % 3 === 0 ? (
                  <Heart className="w-5 h-5 text-accent" fill="currentColor" />
                ) : i % 3 === 1 ? (
                  <Star className="w-4 h-4 text-primary-foreground" fill="currentColor" />
                ) : (
                  <Sparkles className="w-5 h-5 text-accent" />
                )}
              </motion.div>
            ))}

            {/* Elegant Corner Ornaments */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: -360 }}
              transition={{ duration: 2, delay: 0.5, ease: 'easeOut' }}
              className="absolute top-8 left-8"
            >
              <svg width="80" height="80" viewBox="0 0 80 80" className="text-accent">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="6"
                  fill="currentColor"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <motion.g key={i}>
                    <motion.line
                      x1="40"
                      y1="40"
                      x2={40 + Math.cos((angle * Math.PI) / 180) * 20}
                      y2={40 + Math.sin((angle * Math.PI) / 180) * 20}
                      stroke="currentColor"
                      strokeWidth="2"
                      opacity="0.6"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
                    />
                    <motion.circle
                      cx={40 + Math.cos((angle * Math.PI) / 180) * 20}
                      cy={40 + Math.sin((angle * Math.PI) / 180) * 20}
                      r="3"
                      fill="currentColor"
                      opacity="0.8"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
                    />
                  </motion.g>
                ))}
              </svg>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 360 }}
              transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
              className="absolute bottom-8 left-8"
            >
              <svg width="80" height="80" viewBox="0 0 80 80" className="text-accent">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="6"
                  fill="currentColor"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2.5, delay: 0.5, repeat: Infinity }}
                />
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <motion.line
                    key={i}
                    x1="40"
                    y1="40"
                    x2={40 + Math.cos((angle * Math.PI) / 180) * 25}
                    y2={40 + Math.sin((angle * Math.PI) / 180) * 25}
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.7"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.5, delay: i * 0.2, repeat: Infinity }}
                  />
                ))}
              </svg>
            </motion.div>
          </motion.div>

          {/* Center Spectacular Animation */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.3, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.3, rotate: 180 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="text-center relative"
            >
              {/* Majestic Orbiting Elements */}
              {[0, 120, 240].map((angle, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear', delay: i * 0.4 }}
                  className="absolute inset-0"
                  style={{ transformOrigin: 'center' }}
                >
                  <div
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-80px)`,
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], rotate: [-360, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Star className="w-8 h-8 text-accent" fill="currentColor" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}

              {/* Main Centerpiece */}
              <motion.div
                animate={{
                  rotate: [0, 15, -15, 0],
                  scale: [1, 1.15, 1],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block mb-8 relative z-10"
              >
                <Sparkles className="w-28 h-28 text-accent" />
                
                <motion.div
                  animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="absolute inset-0 blur-2xl bg-accent rounded-full"
                />
              </motion.div>

              {/* Elegant Dividers */}
              <div className="relative mb-8">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                  className="h-px w-64 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto"
                />
                
                <div className="flex justify-center gap-3 my-6">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ scale: [1, 1.8, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                      className="w-3 h-3 rounded-full bg-accent"
                    />
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, delay: 1 }}
              >
                <p className="text-primary-foreground script-font text-4xl mb-3">
                  Crafting Your Vision
                </p>
                <motion.p
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-primary-foreground/80 tracking-[0.3em] uppercase text-sm"
                >
                  Please Wait
                </motion.p>
              </motion.div>
            </motion.div>
          </div>

          {/* Radiant Light Beams */}
          {[...Array(16)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 0.2, 0], scaleX: [0, 1, 0] }}
              transition={{
                duration: 2.5,
                delay: 0.6 + i * 0.12,
                repeat: Infinity,
                repeatDelay: 1.5,
              }}
              className="absolute top-1/2 left-1/2 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
              style={{
                width: '55vw',
                transformOrigin: 'left center',
                transform: `rotate(${i * 22.5}deg)`,
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
