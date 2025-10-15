import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';
import { ParallaxCard } from './ParallaxCard';

const stories = [
  {
    id: 1,
    title: 'An Autumn Romance in the City',
    subtitle: 'Sarah & Michael',
    image: 'https://images.unsplash.com/photo-1618106494793-5bc98fc8e4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHdlZGRpbmclMjByZWNlcHRpb24lMjB0YWJsZXxlbnwxfHx8fDE3NjAzNTUzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'A celebration of timeless elegance in the heart of the city, where warm autumn tones met modern sophistication.',
  },
  {
    id: 2,
    title: 'A Coastal Dream in White',
    subtitle: 'Emma & James',
    image: 'https://images.unsplash.com/photo-1759610187365-90ef5d215105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwYmVhY2glMjB3ZWRkaW5nfGVufDF8fHx8MTc2MDM1NTM5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'A breathtaking seaside affair where the ocean breeze carried whispers of forever.',
  },
  {
    id: 3,
    title: 'Garden Enchantment',
    subtitle: 'Olivia & David',
    image: 'https://images.unsplash.com/photo-1669134112565-e749a9b58d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwZmxvcmFsJTIwY2VudGVycGllY2V8ZW58MXx8fHwxNzYwMzU1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'An organic, romantic celebration amidst lush florals and natural beauty.',
  },
];

interface FeaturedStoriesProps {
  onViewStory: (id: number) => void;
  onViewAll: () => void;
}

export function FeaturedStories({ onViewStory, onViewAll }: FeaturedStoriesProps) {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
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
            Our Stories
          </h2>
        </motion.div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group cursor-pointer"
              onClick={() => onViewStory(story.id)}
            >
              <ParallaxCard>
                <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/5] shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Content Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex flex-col justify-end p-8 text-white opacity-0 group-hover:opacity-100"
                  >
                    <p className="text-sm mb-2 tracking-wider">{story.subtitle}</p>
                    <h3 className="script-font text-3xl mb-3">{story.title}</h3>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="w-16 h-px bg-white/60 origin-left"
                    />
                  </motion.div>
                </div>
              </ParallaxCard>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center"
        >
          <button
            onClick={onViewAll}
            className="group inline-flex items-center gap-2 text-primary hover:text-accent transition-colors duration-300"
          >
            <span>View All Stories</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
