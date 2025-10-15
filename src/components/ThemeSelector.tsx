import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, X, Check } from 'lucide-react';
import { themes, applyTheme, getStoredTheme, type Theme } from '../utils/themes';

export function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<Theme>(themes[0]);

  useEffect(() => {
    // Apply stored theme on mount
    const storedTheme = getStoredTheme();
    setSelectedTheme(storedTheme);
    applyTheme(storedTheme);
  }, []);

  const handleThemeSelect = (theme: Theme) => {
    setSelectedTheme(theme);
    applyTheme(theme);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Theme Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 1 }}
        whileHover={{ scale: 1.15, rotate: 15 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center hover:bg-accent transition-all duration-300 border-2 border-primary-foreground/20"
        aria-label="Change theme"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Palette size={26} />
        </motion.div>
        
        {/* Pulse Ring */}
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full border-2 border-primary"
        />
      </motion.button>

      {/* Theme Selector Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-[95vw] max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl bg-card shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border bg-card">
                <div>
                  <h3 className="script-font text-3xl text-foreground">Choose Your Palette</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Select a theme that resonates with your style
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full hover:bg-muted transition-colors duration-200 flex items-center justify-center"
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Theme Grid */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)] bg-card">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {themes.map((theme, index) => (
                    <motion.button
                      key={theme.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ scale: 1.03, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleThemeSelect(theme)}
                      className={`relative p-6 rounded-xl border-2 transition-all duration-300 text-left ${
                        selectedTheme.id === theme.id
                          ? 'border-accent shadow-lg'
                          : 'border-border hover:border-accent/50 shadow-sm'
                      }`}
                      style={{ backgroundColor: theme.colors.card }}
                    >
                      {/* Check Mark */}
                      {selectedTheme.id === theme.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: theme.colors.accent }}
                        >
                          <Check size={14} style={{ color: theme.colors.accentForeground }} />
                        </motion.div>
                      )}

                      {/* Theme Name */}
                      <h4
                        className="mb-2"
                        style={{ color: theme.colors.foreground }}
                      >
                        {theme.name}
                      </h4>

                      {/* Description */}
                      <p
                        className="text-xs mb-4 leading-relaxed"
                        style={{ color: theme.colors.mutedForeground }}
                      >
                        {theme.description}
                      </p>

                      {/* Color Swatches */}
                      <div className="flex gap-2">
                        <div
                          className="w-8 h-8 rounded-full border shadow-sm"
                          style={{
                            backgroundColor: theme.colors.background,
                            borderColor: theme.colors.border,
                          }}
                        />
                        <div
                          className="w-8 h-8 rounded-full border shadow-sm"
                          style={{
                            backgroundColor: theme.colors.primary,
                            borderColor: theme.colors.border,
                          }}
                        />
                        <div
                          className="w-8 h-8 rounded-full border shadow-sm"
                          style={{
                            backgroundColor: theme.colors.secondary,
                            borderColor: theme.colors.border,
                          }}
                        />
                        <div
                          className="w-8 h-8 rounded-full border shadow-sm"
                          style={{
                            backgroundColor: theme.colors.accent,
                            borderColor: theme.colors.border,
                          }}
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
