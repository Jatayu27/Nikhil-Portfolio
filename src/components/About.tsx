import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutProps {
  onContact: () => void;
}

export function About({ onContact }: AboutProps) {
  return (
    <section className="min-h-screen pt-32 pb-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="script-font text-6xl md:text-7xl text-primary mb-6">
            The Visionary
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1633051567046-844064059c53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGxhbm5lciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjAzNTUzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Wedding Planner"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 space-y-8"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="w-24 h-px bg-accent origin-left"
            />
            
            <h2 className="script-font text-5xl text-primary">
              Hello, I'm Alexandria
            </h2>
            
            <p className="text-muted-foreground leading-relaxed text-lg">
              I believe that weddings are more than events—they're the culmination of two lives coming together, deserving to be celebrated with intention, artistry, and heart.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My journey began with a love for design and creating experiences that move people. I approach every wedding as an artist approaches a canvas: with curiosity, care, and commitment to craft.
            </p>

            <div className="pt-6">
              <p className="script-font text-2xl text-primary mb-8">
                Let's create something beautiful together.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onContact}
                className="bg-primary text-white px-10 py-4 rounded-full hover:bg-accent transition-colors duration-300 shadow-lg"
              >
                Get in Touch
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-card rounded-lg p-12 shadow-lg"
        >
          <h3 className="script-font text-5xl text-primary text-center mb-16">
            What Guides My Work
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {['Authenticity', 'Artistry', 'Connection'].map((value, index) => (
              <motion.div
                key={value}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                  className="w-16 h-px bg-accent mx-auto mb-6"
                />
                <h4 className="text-2xl text-primary mb-4">{value}</h4>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
