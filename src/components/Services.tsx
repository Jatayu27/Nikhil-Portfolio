import { motion } from 'motion/react';
import { Sparkles, Palette, Heart, Crown } from 'lucide-react';

const services = [
  {
    icon: Crown,
    title: 'Full-Service Curation',
    description: 'A comprehensive, white-glove experience from the first consultation to the final farewell. We handle every aspect of your celebration with meticulous attention to detail.',
    features: [
      'Unlimited planning consultations',
      'Complete vendor sourcing and management',
      'Design concept and styling',
      'Timeline and budget management',
      'Day-of coordination and execution',
      'Post-event wrap-up',
    ],
  },
  {
    icon: Palette,
    title: 'Design & Styling',
    description: 'For couples who have secured their venue and vendors but desire artistic vision and aesthetic expertise to bring their celebration to life.',
    features: [
      'Personalized design consultation',
      'Custom color palette and mood boards',
      'Floral and decor curation',
      'Stationery design coordination',
      'Styling on wedding day',
      'Vendor collaboration',
    ],
  },
  {
    icon: Heart,
    title: 'Intimate Elopements',
    description: 'A bespoke experience for couples seeking an intimate, meaningful celebration. We create beauty in simplicity.',
    features: [
      'Location scouting and recommendations',
      'Micro-wedding design',
      'Vendor coordination',
      'Photography and floral arrangements',
      'Personalized ceremony details',
      'Complete day-of management',
    ],
  },
  {
    icon: Sparkles,
    title: 'Day-of Coordination',
    description: 'Peace of mind for your wedding day. We ensure seamless execution of your vision while you focus on the joy of the moment.',
    features: [
      'Final planning meeting',
      'Vendor communication and timeline',
      'Setup oversight',
      'Wedding day management',
      'Problem-solving and coordination',
      'Guest assistance',
    ],
  },
];

interface ServicesProps {
  onContact: () => void;
}

export function Services({ onContact }: ServicesProps) {
  return (
    <section className="min-h-screen pt-32 pb-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-px bg-accent mx-auto mb-8"
          />
          <h1 className="script-font text-6xl md:text-7xl text-primary mb-6">
            The Experience
          </h1>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-card rounded-lg p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/50 group"
            >
              <div className="flex items-start gap-6 mb-8">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center group-hover:shadow-md"
                >
                  <service.icon className="w-8 h-8 text-accent" />
                </motion.div>
                <div>
                  <h3 className="text-2xl text-primary mb-3 group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </div>
              
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="h-px bg-gradient-to-r from-accent/20 via-accent/50 to-accent/20 mb-6 origin-left"
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.features.map((feature, i) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-accent mt-1 text-lg">•</span>
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContact}
            className="bg-primary text-white px-12 py-5 rounded-full hover:bg-accent transition-colors duration-300 shadow-xl hover:shadow-2xl"
          >
            Begin Your Story
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
