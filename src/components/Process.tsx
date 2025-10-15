import { motion, useScroll, useTransform } from 'motion/react';
import { Lightbulb, Palette, Sparkles, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useRef } from 'react';

const steps = [
  {
    number: '01',
    icon: Lightbulb,
    title: 'Discovery',
    description: 'We begin with an intimate conversation about your story, vision, and dreams for your celebration.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    details: 'Getting to know you, understanding your unique love story, and exploring your aesthetic preferences.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Design',
    description: 'Together we craft a comprehensive design concept that reflects your unique aesthetic and personality.',
    image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    details: 'Creating mood boards, color palettes, and conceptual designs tailored to your vision.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Curation',
    description: 'Every vendor, detail, and moment is thoughtfully selected and orchestrated to perfection.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    details: 'Coordinating with our trusted network of artisans, venues, and creative partners.',
  },
  {
    number: '04',
    icon: Calendar,
    title: 'Celebration',
    description: 'On your day, we ensure every element unfolds seamlessly while you savor each beautiful moment.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    details: 'Full-day coordination ensuring flawless execution and unforgettable memories.',
  },
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  return (
    <section ref={containerRef} className="py-32 px-6 bg-background relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-px bg-accent mx-auto mb-8"
          />
          <h2 className="script-font text-6xl md:text-7xl text-primary mb-6">
            Our Process
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A thoughtful journey from vision to reality, crafted with precision and care
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-border to-transparent" />
            <motion.div
              style={{
                scaleY: scrollYProgress,
              }}
              className="absolute top-0 left-0 right-0 h-full bg-gradient-to-b from-accent via-accent to-primary origin-top"
            />
          </div>

          {/* Steps */}
          <div className="space-y-32">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Mobile Layout */}
                  <div className="lg:hidden">
                    <div className="bg-card rounded-2xl overflow-hidden shadow-xl border border-border/50 hover:border-accent/30 transition-all duration-500 hover:shadow-2xl group">
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.6 }}
                          className="w-full h-full"
                        >
                          <ImageWithFallback
                            src={step.image}
                            alt={step.title}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        
                        {/* Floating Number Badge */}
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.2, type: 'spring', bounce: 0.4 }}
                          className="absolute top-6 right-6 w-16 h-16 bg-background/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-accent/20"
                        >
                          <span className="script-font text-2xl text-accent">{step.number}</span>
                        </motion.div>
                      </div>

                      {/* Content */}
                      <div className="p-8">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center group-hover:shadow-md transition-shadow duration-300">
                            <step.icon className="w-7 h-7 text-accent" />
                          </div>
                          <h3 className="text-3xl text-primary group-hover:text-accent transition-colors duration-300">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          {step.description}
                        </p>
                        <p className="text-sm text-muted-foreground/70 italic">
                          {step.details}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Layout - Alternating */}
                  <div className="hidden lg:block">
                    <div className={`grid grid-cols-2 gap-16 items-center ${isEven ? '' : 'direction-rtl'}`}>
                      {/* Content Side */}
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className={`${isEven ? 'text-right pr-12' : 'text-left pl-12'} direction-ltr`}
                      >
                        {/* Number */}
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.3, type: 'spring', bounce: 0.5 }}
                          className={`script-font text-8xl text-accent/10 mb-4 ${isEven ? 'text-right' : 'text-left'}`}
                        >
                          {step.number}
                        </motion.div>

                        {/* Icon and Title */}
                        <div className={`flex items-center gap-4 mb-6 ${isEven ? 'flex-row-reverse' : 'flex-row'}`}>
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                            className="w-16 h-16 rounded-full bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-300 flex-shrink-0"
                          >
                            <step.icon className="w-8 h-8 text-accent" />
                          </motion.div>
                          <h3 className="text-4xl text-primary">
                            {step.title}
                          </h3>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                          {step.description}
                        </p>
                        
                        {/* Details */}
                        <p className="text-sm text-muted-foreground/70 italic">
                          {step.details}
                        </p>
                      </motion.div>

                      {/* Image Side */}
                      <motion.div
                        initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="direction-ltr"
                      >
                        <div className="relative group">
                          {/* Main Image Card */}
                          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 group-hover:border-accent/30 transition-all duration-500 group-hover:shadow-accent/10">
                            <div className="aspect-[4/3] relative overflow-hidden">
                              <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.6 }}
                                className="w-full h-full"
                              >
                                <ImageWithFallback
                                  src={step.image}
                                  alt={step.title}
                                  className="w-full h-full object-cover"
                                />
                              </motion.div>
                              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                          </div>

                          {/* Decorative Glass Card */}
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className={`absolute -bottom-6 ${isEven ? '-left-6' : '-right-6'} bg-background/95 backdrop-blur-md rounded-xl p-6 shadow-xl border border-accent/20 max-w-xs`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                              <p className="text-sm text-muted-foreground">
                                Step {step.number.replace('0', '')} of 4
                              </p>
                            </div>
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Center Timeline Dot (Desktop Only) */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4, type: 'spring', bounce: 0.5 }}
                    className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <div className="relative">
                      {/* Outer glow ring */}
                      <motion.div
                        animate={{
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 0.2, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="absolute inset-0 w-12 h-12 rounded-full bg-accent/20 blur-md"
                      />
                      
                      {/* Main dot */}
                      <div className="relative w-12 h-12 rounded-full bg-background border-4 border-accent shadow-lg flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-accent" />
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-24"
        >
          <p className="text-muted-foreground mb-6 text-lg">
            Ready to begin your journey?
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-24 h-px bg-accent mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
