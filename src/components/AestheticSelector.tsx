import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check, Sparkles } from 'lucide-react';

interface AestheticOption {
  id: string;
  title: string;
  image: string;
}

interface AestheticSelectorProps {
  options: AestheticOption[];
  selected: string[];
  onToggle: (id: string) => void;
}

export function AestheticSelector({ options, selected, onToggle }: AestheticSelectorProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {options.map((option, index) => {
        const isSelected = selected.includes(option.id);
        
        return (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onToggle(option.id)}
            className={`relative group aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all duration-500 ${
              isSelected
                ? 'border-accent shadow-2xl shadow-accent/30'
                : 'border-transparent hover:border-accent/30'
            }`}
          >
            {/* Image */}
            <div className="w-full h-full">
              <ImageWithFallback
                src={option.image}
                alt={option.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Gradient Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 ${
                isSelected ? 'opacity-100' : 'opacity-70 group-hover:opacity-90'
              }`}
            />

            {/* Title */}
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className={`transition-all duration-300 ${
                isSelected ? 'text-lg' : 'text-base'
              }`}>
                {option.title}
              </h3>
            </div>

            {/* Selection Indicator */}
            <AnimatePresence>
              {isSelected && (
                <>
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    transition={{ duration: 0.4, type: 'spring', bounce: 0.5 }}
                    className="absolute top-4 right-4 w-10 h-10 bg-accent rounded-full flex items-center justify-center shadow-lg z-10"
                  >
                    <Check className="w-6 h-6 text-white" />
                  </motion.div>

                  {/* Sparkle Effect */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="absolute top-2 right-2"
                  >
                    <Sparkles className="w-8 h-8 text-accent" />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Shimmer Effect on Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <motion.div
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

function AnimatePresence({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
