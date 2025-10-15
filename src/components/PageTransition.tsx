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
              duration: 1.5,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="absolute top-0 left-0 bottom-0 w-1/2 bg-gradient-to-r from-primary via-primary to-primary/95 shadow-2xl overflow-hidden"
          >
            {/* Fabric Texture with Wave Effect */}
            <div className="absolute inset-0 opacity-20">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0 }}
                  animate={{ x: [0, -10, 10, 0] }}
                  transition={{
                    duration: 3,
                    delay: i * 0.05,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-0 bottom-0 w-px bg-primary-foreground"
                  style={{ left: `${i * 3.33}%` }}
                />
              ))}
            </div>

            {/* Ornamental Rope/Tassel Top */}
            <motion.div
              initial={{ y: -100, rotate: -45 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              className="absolute top-0 right-0 w-32 h-32"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full text-accent opacity-60">
                  <motion.circle
                    cx="50"
                    cy="20"
                    r="8"
                    fill="currentColor"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.path
                    d="M 50 20 Q 45 40, 50 60 Q 55 40, 50 20"
                    fill="currentColor"
                    opacity="0.8"
                    animate={{ d: ['M 50 20 Q 45 40, 50 60 Q 55 40, 50 20', 'M 50 20 Q 48 40, 50 60 Q 52 40, 50 20'] }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                  />
                  {[...Array(8)].map((_, i) => (
                    <motion.line
                      key={i}
                      x1="50"
                      y1="60"
                      x2={50 + (i - 4) * 3}
                      y2={80 + Math.abs(i - 4) * 5}
                      stroke="currentColor"
                      strokeWidth="1.5"
                      opacity="0.6"
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                    />
                  ))}
                </svg>
              </motion.div>
            </motion.div>

            {/* Elegant Border with Animation */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-accent to-transparent"
            >
              <motion.div
                animate={{ y: ['0%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-full h-20 bg-gradient-to-b from-transparent via-primary-foreground/40 to-transparent"
              />
            </motion.div>

            {/* Floating Embellishments */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0, 1, 0],
                  x: [0, Math.random() * 100 - 50],
                  y: [100, -100],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 0.5,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  left: `${Math.random() * 80}%`,
                  bottom: 0,
                }}
              >
                {i % 3 === 0 ? (
                  <Heart className="w-4 h-4 text-accent" />
                ) : i % 3 === 1 ? (
                  <Star className="w-3 h-3 text-primary-foreground" />
                ) : (
                  <Sparkles className="w-4 h-4 text-accent" />
                )}
              </motion.div>
            ))}

            {/* Decorative Corner Top */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 0.7, scale: 1, rotate: 360 }}
              transition={{ duration: 1.5, delay: 0.4, ease: 'easeOut' }}
              className="absolute top-12 right-12"
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <motion.path
                  d="M0 0 L25 0 M0 0 L0 25"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-accent"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                />
                <motion.circle
                  cx="30"
                  cy="30"
                  r="4"
                  fill="currentColor"
                  className="text-accent"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <motion.line
                    key={i}
                    x1="30"
                    y1="30"
                    x2={30 + Math.cos((angle * Math.PI) / 180) * 12}
                    y2={30 + Math.sin((angle * Math.PI) / 180) * 12}
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-accent"
                    opacity="0.5"
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                  />
                ))}
              </svg>
            </motion.div>

            {/* Decorative Corner Bottom */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 0.7, scale: 1, rotate: -360 }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
              className="absolute bottom-12 right-12"
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <motion.path
                  d="M0 60 L25 60 M0 60 L0 35"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-accent"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                />
                <motion.circle
                  cx="30"
                  cy="30"
                  r="4"
                  fill="currentColor"
                  className="text-accent"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                />
              </svg>
            </motion.div>
          </motion.div>

          {/* Right Curtain */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              duration: 1.5,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="absolute top-0 right-0 bottom-0 w-1/2 bg-gradient-to-l from-primary via-primary to-primary/95 shadow-2xl overflow-hidden"
          >
            {/* Fabric Texture with Wave Effect */}
            <div className="absolute inset-0 opacity-20">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 0 }}
                  animate={{ x: [0, 10, -10, 0] }}
                  transition={{
                    duration: 3,
                    delay: i * 0.05,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-0 bottom-0 w-px bg-primary-foreground"
                  style={{ left: `${i * 3.33}%` }}
                />
              ))}
            </div>

            {/* Ornamental Rope/Tassel Top */}
            <motion.div
              initial={{ y: -100, rotate: 45 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              className="absolute top-0 left-0 w-32 h-32"
            >
              <motion.div
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full text-accent opacity-60">
                  <motion.circle
                    cx="50"
                    cy="20"
                    r="8"
                    fill="currentColor"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.path
                    d="M 50 20 Q 45 40, 50 60 Q 55 40, 50 20"
                    fill="currentColor"
                    opacity="0.8"
                    animate={{ d: ['M 50 20 Q 45 40, 50 60 Q 55 40, 50 20', 'M 50 20 Q 52 40, 50 60 Q 48 40, 50 20'] }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                  />
                  {[...Array(8)].map((_, i) => (
                    <motion.line
                      key={i}
                      x1="50"
                      y1="60"
                      x2={50 + (i - 4) * 3}
                      y2={80 + Math.abs(i - 4) * 5}
                      stroke="currentColor"
                      strokeWidth="1.5"
                      opacity="0.6"
                      animate={{ opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                    />
                  ))}
                </svg>
              </motion.div>
            </motion.div>

            {/* Elegant Border with Animation */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent via-accent to-transparent"
            >
              <motion.div
                animate={{ y: ['0%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-full h-20 bg-gradient-to-b from-transparent via-primary-foreground/40 to-transparent"
              />
            </motion.div>

            {/* Floating Embellishments */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0, 1, 0],
                  x: [0, Math.random() * 100 - 50],
                  y: [100, -100],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 0.5,
                  repeat: Infinity,
                }}
                className="absolute"
                style={{
                  right: `${Math.random() * 80}%`,
                  bottom: 0,
                }}
              >
                {i % 3 === 0 ? (
                  <Heart className="w-4 h-4 text-accent" />
                ) : i % 3 === 1 ? (
                  <Star className="w-3 h-3 text-primary-foreground" />
                ) : (
                  <Sparkles className="w-4 h-4 text-accent" />
                )}
              </motion.div>
            ))}

            {/* Decorative Corner Top */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 0.7, scale: 1, rotate: -360 }}
              transition={{ duration: 1.5, delay: 0.4, ease: 'easeOut' }}
              className="absolute top-12 left-12"
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <motion.path
                  d="M60 0 L35 0 M60 0 L60 25"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-accent"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                />
                <motion.circle
                  cx="30"
                  cy="30"
                  r="4"
                  fill="currentColor"
                  className="text-accent"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <motion.line
                    key={i}
                    x1="30"
                    y1="30"
                    x2={30 + Math.cos((angle * Math.PI) / 180) * 12}
                    y2={30 + Math.sin((angle * Math.PI) / 180) * 12}
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-accent"
                    opacity="0.5"
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                  />
                ))}
              </svg>
            </motion.div>

            {/* Decorative Corner Bottom */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{ opacity: 0.7, scale: 1, rotate: 360 }}
              transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
              className="absolute bottom-12 left-12"
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <motion.path
                  d="M60 60 L35 60 M60 60 L60 35"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-accent"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                />
                <motion.circle
                  cx="30"
                  cy="30"
                  r="4"
                  fill="currentColor"
                  className="text-accent"
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                />
              </svg>
            </motion.div>
          </motion.div>

          {/* Center Logo/Animation */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.3, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.3, rotate: 180 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-center relative"
            >
              {/* Orbiting Elements */}
              {[0, 120, 240].map((angle, i) => (
                <motion.div
                  key={i}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear', delay: i * 0.3 }}
                  className="absolute inset-0"
                  style={{ transformOrigin: 'center' }}
                >
                  <div
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-60px)`,
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], rotate: [-360, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Star className="w-6 h-6 text-accent" fill="currentColor" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}

              {/* Main Icon */}
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block mb-6 relative z-10"
              >
                <Sparkles className="w-20 h-20 text-accent" />
                
                {/* Glow Effect */}
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 blur-xl bg-accent rounded-full"
                />
              </motion.div>

              {/* Animated Lines */}
              <div className="relative">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="h-px w-48 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-6"
                />
                
                {/* Pulsing Dots */}
                <div className="flex justify-center gap-2 mb-6">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-accent"
                    />
                  ))}
                </div>
              </div>

              {/* Text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <p className="text-primary-foreground script-font text-2xl mb-2">
                  Loading
                </p>
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-primary-foreground/60 text-sm tracking-widest uppercase"
                >
                  Please wait...
                </motion.p>
              </motion.div>
            </motion.div>
          </div>

          {/* Light Rays from Center */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 0.15, 0], scaleX: [0, 1, 0] }}
              transition={{
                duration: 2,
                delay: 0.5 + i * 0.1,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="absolute top-1/2 left-1/2 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
              style={{
                width: '50vw',
                transformOrigin: 'left center',
                transform: `rotate(${i * 30}deg)`,
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
