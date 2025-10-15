import { motion } from 'motion/react';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface MagicButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export function MagicButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
}: MagicButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Create particles on click
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    // Clean up particles after animation
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1000);

    onClick?.();
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-primary text-primary-foreground hover:bg-accent'
      : 'bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white hover:text-primary';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={handleClick}
      className={`relative px-12 py-5 rounded-full transition-all duration-500 overflow-hidden ${baseStyles} ${className}`}
    >
      {/* Shimmer effect on hover */}
      <motion.div
        animate={{
          x: isHovered ? ['0%', '200%'] : '0%',
        }}
        transition={{
          duration: 0.8,
          repeat: isHovered ? Infinity : 0,
          ease: 'linear',
        }}
        className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        style={{
          transform: 'skewX(-20deg)',
        }}
      />

      {/* Sparkles on hover */}
      {isHovered && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: [0, (Math.random() - 0.5) * 40],
                y: [0, (Math.random() - 0.5) * 40],
              }}
              transition={{
                duration: 1,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 0.5,
              }}
              className="absolute top-1/2 left-1/2"
            >
              <Sparkles className="w-3 h-3" style={{ color: 'currentColor' }} />
            </motion.div>
          ))}
        </>
      )}

      {/* Click particles */}
      {particles.map((particle, i) => (
        <motion.div
          key={particle.id}
          initial={{
            opacity: 1,
            scale: 1,
            x: particle.x,
            y: particle.y,
          }}
          animate={{
            opacity: 0,
            scale: 0,
            x: particle.x + Math.cos((i / 12) * Math.PI * 2) * 100,
            y: particle.y + Math.sin((i / 12) * Math.PI * 2) * 100,
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute w-2 h-2 bg-current rounded-full pointer-events-none"
        />
      ))}

      {/* Button content */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
