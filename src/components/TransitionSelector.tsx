import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wand2 } from 'lucide-react';

export type TransitionType = 'curtain' | 'iris' | 'slide' | 'fade' | 'ripple';

interface TransitionSelectorProps {
  currentTransition: TransitionType;
  onTransitionChange: (transition: TransitionType) => void;
  isScrolled: boolean;
}

const transitionOptions = [
  {
    id: 'curtain' as TransitionType,
    name: 'Curtain',
    icon: '🎭',
  },
  {
    id: 'iris' as TransitionType,
    name: 'Iris',
    icon: '⭕',
  },
  {
    id: 'slide' as TransitionType,
    name: 'Slide',
    icon: '⬇️',
  },
  {
    id: 'fade' as TransitionType,
    name: 'Fade',
    icon: '💕',
  },
  {
    id: 'ripple' as TransitionType,
    name: 'Ripple',
    icon: '〰️',
  },
];

export function TransitionSelector({ currentTransition, onTransitionChange, isScrolled }: TransitionSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentOption = transitionOptions.find((opt) => opt.id === currentTransition);

  return (
    <div className="relative">
      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 w-52 bg-card/98 backdrop-blur-xl rounded-xl shadow-2xl border border-border overflow-hidden z-[60]"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-border bg-muted/30">
              <div className="flex items-center gap-2">
                <Wand2 className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Transition Style</span>
              </div>
            </div>

            {/* Options Grid */}
            <div className="p-2 grid grid-cols-2 gap-1">
              {transitionOptions.map((option) => {
                const isSelected = option.id === currentTransition;
                
                return (
                  <motion.button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      onTransitionChange(option.id);
                      setIsOpen(false);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative px-3 py-2.5 rounded-lg transition-all duration-300 ${
                      isSelected
                        ? 'bg-accent/15 border border-accent/40'
                        : 'hover:bg-muted/50 border border-transparent'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-2xl">{option.icon}</span>
                      <span className={`text-xs ${isSelected ? 'text-accent' : 'text-muted-foreground'}`}>
                        {option.name}
                      </span>
                    </div>
                    {isSelected && (
                      <motion.div
                        layoutId="selected-transition"
                        className="absolute inset-0 rounded-lg bg-accent/5"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
          isScrolled
            ? isOpen
              ? 'bg-accent/15 border border-accent/40 text-accent'
              : 'bg-muted/50 hover:bg-muted text-muted-foreground hover:text-primary'
            : isOpen
              ? 'bg-white/20 border border-white/40 text-white'
              : 'bg-white/10 hover:bg-white/15 text-white/80 hover:text-white'
        }`}
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <Wand2 className="w-4 h-4" />
        </motion.div>
        <span className="text-sm hidden sm:inline">{currentOption?.name}</span>
        <span className="text-base">{currentOption?.icon}</span>
      </motion.button>
    </div>
  );
}
