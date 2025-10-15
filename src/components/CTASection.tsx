import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  onContact: () => void;
}

export function CTASection({ onContact }: CTASectionProps) {
  return (
    <section className="py-32 px-6 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.5, 0],
              scale: [1, 2, 3],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 15,
              delay: i * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute rounded-full bg-primary-foreground"
            style={{
              width: '200px',
              height: '200px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-px bg-primary-foreground/40 mx-auto mb-12"
          />

          <h2 className="script-font text-5xl md:text-6xl mb-8">
            Ready to Begin?
          </h2>
          
          <p className="text-xl md:text-2xl mb-12 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Let's transform your vision into an unforgettable celebration that reflects your unique love story.
          </p>

          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContact}
            className="group bg-primary-foreground text-primary px-12 py-5 rounded-full shadow-2xl hover:shadow-accent/20 transition-all duration-300 inline-flex items-center gap-3"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
