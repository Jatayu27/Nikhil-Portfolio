import { motion } from 'motion/react';
import { Heart, Sparkles, Users } from 'lucide-react';
import { ParallaxCard } from './ParallaxCard';

const values = [
  {
    icon: Heart,
    title: 'Authentic Connection',
    description: 'We believe every celebration should reflect the genuine story of the couple, not follow trends or templates.',
  },
  {
    icon: Sparkles,
    title: 'Artful Curation',
    description: 'Every detail is thoughtfully selected and beautifully orchestrated to create a cohesive, memorable experience.',
  },
  {
    icon: Users,
    title: 'Collaborative Journey',
    description: 'Your vision is at the heart of everything we do. We listen, guide, and bring your dreams to life.',
  },
];

export function Philosophy() {
  return (
    <section className="py-32 px-6 bg-card relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.05, 0],
              scale: [1, 1.5, 2],
            }}
            transition={{
              duration: 8,
              delay: i * 2.5,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="absolute rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
            style={{
              width: '400px',
              height: '400px',
              left: `${20 + i * 30}%`,
              top: `${10 + i * 20}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
          <h2 className="script-font text-6xl md:text-7xl text-primary mb-8">
            Our Philosophy
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center group"
            >
              <ParallaxCard>
                <div className="relative p-6 rounded-2xl bg-gradient-to-br from-card to-background/50 border border-border/50 group-hover:border-accent/30 transition-all duration-500 group-hover:shadow-xl">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-accent/20 to-secondary/20 mb-8 group-hover:shadow-lg"
                  >
                    <value.icon className="w-10 h-10 text-accent" />
                  </motion.div>
                  <h3 className="text-2xl text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </ParallaxCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
