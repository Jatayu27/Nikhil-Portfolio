import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BrandValues() {
  return (
    <section className="py-32 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Wedding planning details"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Decorative floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-background rounded-2xl p-8 shadow-2xl border border-border/50 max-w-xs"
            >
              <p className="script-font text-3xl text-accent mb-2">15+</p>
              <p className="text-muted-foreground">Years Creating Unforgettable Moments</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="w-32 h-px bg-accent mb-8 origin-left"
            />

            <h2 className="script-font text-6xl md:text-7xl text-primary mb-8">
              Why Choose Us
            </h2>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl text-primary mb-3">Personalized Artistry</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We don't believe in one-size-fits-all. Each celebration is a unique canvas where your love story becomes art.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h3 className="text-2xl text-primary mb-3">Meticulous Attention</h3>
                <p className="text-muted-foreground leading-relaxed">
                  From the grandest vision to the smallest detail, nothing escapes our thoughtful consideration and expert execution.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl text-primary mb-3">Seamless Experience</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We handle every complexity so you can be fully present, enjoying your celebration with peace of mind.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h3 className="text-2xl text-primary mb-3">Trusted Network</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our curated relationships with exceptional vendors ensure excellence at every turn.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
