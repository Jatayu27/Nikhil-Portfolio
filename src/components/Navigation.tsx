import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Navigation({ onNavigate, currentPage }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Our Stories', value: 'stories' },
    { label: 'Services', value: 'services' },
    { label: 'About', value: 'about' },
    { label: 'Journal', value: 'journal' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-card/95 backdrop-blur-md shadow-lg border-b border-border' 
            : 'bg-gradient-to-b from-black/40 to-transparent backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.button
              onClick={() => onNavigate('home')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`group flex items-center gap-3 transition-colors duration-300 ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles className="w-6 h-6" />
              </motion.div>
              <div className="text-left">
                <div className="script-font text-2xl md:text-3xl leading-tight">
                  Art of the Occasion
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className={`h-px mt-1 origin-left ${
                    isScrolled ? 'bg-accent' : 'bg-white/60'
                  }`}
                />
              </div>
            </motion.button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              <div className="flex items-center space-x-1">
                {navItems.map((item) => (
                  <motion.button
                    key={item.value}
                    onClick={() => onNavigate(item.value)}
                    whileHover={{ y: -2 }}
                    className="relative px-5 py-2 rounded-full transition-all duration-300"
                  >
                    {currentPage === item.value && (
                      <motion.div
                        layoutId="activePage"
                        className={`absolute inset-0 rounded-full ${
                          isScrolled 
                            ? 'bg-accent/10 border border-accent/20' 
                            : 'bg-white/10 border border-white/20'
                        }`}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className={`relative z-10 ${
                      currentPage === item.value
                        ? isScrolled
                          ? 'text-accent'
                          : 'text-white'
                        : isScrolled
                        ? 'text-muted-foreground hover:text-primary'
                        : 'text-white/80 hover:text-white'
                    }`}>{item.label}</span>
                  </motion.button>
                ))}
              </div>
              
              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('contact')}
                className={`px-6 py-2.5 rounded-full transition-all duration-300 ${
                  isScrolled
                    ? 'bg-primary text-primary-foreground hover:bg-accent shadow-md'
                    : 'bg-card/90 text-primary hover:bg-card shadow-lg'
                }`}
              >
                Begin Your Story
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-full transition-colors duration-300 ${
                isScrolled
                  ? 'bg-muted text-primary'
                  : 'bg-card/10 backdrop-blur-sm text-white'
              }`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 right-0 z-40 lg:hidden"
          >
            <div className="bg-card/98 backdrop-blur-xl border-b border-border shadow-2xl">
              <div className="px-6 py-6 space-y-1 max-w-7xl mx-auto">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.value}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      onNavigate(item.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-5 py-3 rounded-xl transition-all duration-300 flex items-center justify-between group ${
                      currentPage === item.value
                        ? 'bg-accent/10 text-accent border border-accent/20'
                        : 'text-muted-foreground hover:bg-muted hover:text-primary'
                    }`}
                  >
                    <span>{item.label}</span>
                    {currentPage === item.value && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 rounded-full bg-accent"
                      />
                    )}
                  </motion.button>
                ))}
                
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  onClick={() => {
                    onNavigate('contact');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full mt-4 px-5 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-accent transition-colors duration-300"
                >
                  Begin Your Story
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}