import { motion } from 'motion/react';
import { themes } from '../utils/themes';
import { Sparkles } from 'lucide-react';

export function ThemeShowcase() {
  return (
    <section className="py-32 px-6 bg-background relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.03, 0],
              scale: [1, 1.5, 2],
            }}
            transition={{
              duration: 10,
              delay: i * 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="absolute rounded-full bg-accent"
            style={{
              width: '500px',
              height: '500px',
              left: `${10 + i * 20}%`,
              top: `${5 + i * 15}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-px bg-accent mx-auto mb-8"
          />
          <h2 className="script-font text-6xl md:text-7xl text-foreground mb-6">
            Beautiful Themes
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our curated collection of elegant color palettes, each designed to reflect your unique style
          </p>
        </motion.div>

        {/* Theme Preview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
          {themes.map((theme, index) => (
            <motion.div
              key={theme.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group"
            >
              <div className="aspect-square rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-shadow duration-300 relative">
                {/* Color Blocks */}
                <div className="w-full h-full grid grid-cols-2 grid-rows-2">
                  <div style={{ backgroundColor: theme.colors.background }} />
                  <div style={{ backgroundColor: theme.colors.primary }} />
                  <div style={{ backgroundColor: theme.colors.secondary }} />
                  <div style={{ backgroundColor: theme.colors.accent }} />
                </div>
                
                {/* Overlay with Name */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center"
                >
                  <div className="text-center px-4">
                    <Sparkles className="w-6 h-6 text-white mx-auto mb-2" />
                    <p className="text-white text-sm">{theme.name}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-6">
            Click the palette icon in the bottom right to explore and switch themes
          </p>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <Sparkles className="w-8 h-8 text-accent mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
