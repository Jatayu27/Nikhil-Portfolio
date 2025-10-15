import { motion } from 'motion/react';
import { Sparkles, Heart, Star, Flower2 } from 'lucide-react';

export function FloatingElements() {
  const elements = [
    { Icon: Sparkles, delay: 0, duration: 20, x: '10%', y: '20%' },
    { Icon: Heart, delay: 2, duration: 25, x: '80%', y: '15%' },
    { Icon: Star, delay: 4, duration: 22, x: '20%', y: '70%' },
    { Icon: Flower2, delay: 1, duration: 23, x: '85%', y: '60%' },
    { Icon: Sparkles, delay: 3, duration: 21, x: '50%', y: '40%' },
    { Icon: Star, delay: 5, duration: 24, x: '15%', y: '50%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute opacity-10"
          style={{
            left: element.x,
            top: element.y,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            delay: element.delay,
            ease: 'easeInOut',
          }}
        >
          <element.Icon className="w-8 h-8 text-accent" />
        </motion.div>
      ))}
    </div>
  );
}
