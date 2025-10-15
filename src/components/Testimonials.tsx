import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah & Michael',
    event: 'Autumn City Wedding',
    quote: "From our first meeting, we knew we were in the hands of true artists. Every detail was thoughtfully curated, and our wedding day felt like a beautiful dream brought to life.",
    rating: 5,
  },
  {
    id: 2,
    name: 'Emma & James',
    event: 'Coastal Celebration',
    quote: "The team didn't just plan our wedding; they told our love story through every element. Our guests are still talking about it months later.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Olivia & David',
    event: 'Garden Romance',
    quote: "Working with Art of the Occasion was an absolute joy. They took our vision and elevated it beyond what we could have imagined. Pure magic.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-32 px-6 bg-secondary/20 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 opacity-10">
        <Quote className="w-40 h-40 text-accent" />
      </div>
      <div className="absolute bottom-20 left-10 opacity-10">
        <Quote className="w-40 h-40 text-accent transform rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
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
          <h2 className="script-font text-6xl md:text-7xl text-primary mb-6">
            Love Notes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            What our couples are saying about their extraordinary celebrations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-border/50 hover:border-accent/30">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.2 + i * 0.1 }}
                    >
                      <Star className="w-5 h-5 fill-accent text-accent" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-muted-foreground leading-relaxed mb-8 flex-grow italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="border-t border-border/50 pt-6">
                  <p className="text-primary mb-1">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.event}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
