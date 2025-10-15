import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const allStories = [
  {
    id: 1,
    title: 'An Autumn Romance in the City',
    couple: 'Sarah & Michael',
    location: 'New York City',
    season: 'Fall 2024',
    image: 'https://images.unsplash.com/photo-1618106494793-5bc98fc8e4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHdlZGRpbmclMjByZWNlcHRpb24lMjB0YWJsZXxlbnwxfHx8fDE3NjAzNTUzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    title: 'A Coastal Dream in White',
    couple: 'Emma & James',
    location: 'Hamptons, NY',
    season: 'Summer 2024',
    image: 'https://images.unsplash.com/photo-1759610187365-90ef5d215105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwYmVhY2glMjB3ZWRkaW5nfGVufDF8fHx8MTc2MDM1NTM5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    title: 'Garden Enchantment',
    couple: 'Olivia & David',
    location: 'Napa Valley, CA',
    season: 'Spring 2024',
    image: 'https://images.unsplash.com/photo-1669134112565-e749a9b58d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwZmxvcmFsJTIwY2VudGVycGllY2V8ZW58MXx8fHwxNzYwMzU1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    title: 'Bohemian Bliss',
    couple: 'Isabella & Lucas',
    location: 'Joshua Tree, CA',
    season: 'Spring 2024',
    image: 'https://images.unsplash.com/photo-1664404636987-5ce23d6d7ce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBib2hlbWlhbiUyMHdlZGRpbmd8ZW58MXx8fHwxNzYwMzU1Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    title: 'Modern Minimalism',
    couple: 'Sophia & Alexander',
    location: 'Los Angeles, CA',
    season: 'Winter 2024',
    image: 'https://images.unsplash.com/photo-1692897507174-18888393e47f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsaXN0JTIwd2VkZGluZ3xlbnwxfHx8fDE3NjAzNTUzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 6,
    title: 'Timeless Elegance',
    couple: 'Charlotte & William',
    location: 'Charleston, SC',
    season: 'Fall 2023',
    image: 'https://images.unsplash.com/photo-1729603370273-facc0600d259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwdGltZWxlc3MlMjB3ZWRkaW5nJTIwdmVudWV8ZW58MXx8fHwxNzYwMzU1Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

interface StoriesGalleryProps {
  onViewStory: (id: number) => void;
}

export function StoriesGallery({ onViewStory }: StoriesGalleryProps) {
  return (
    <section className="min-h-screen pt-32 pb-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="script-font text-6xl md:text-7xl text-primary mb-6">
            Our Stories
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every wedding is a chapter in our portfolio of love stories. Explore the artistry, emotion, and elegance we've crafted for couples from around the world.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {allStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => onViewStory(story.id)}
            >
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-[3/4]">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-8 left-8 right-8 text-white opacity-0 group-hover:opacity-100"
                >
                  <p className="text-sm mb-2">{story.couple}</p>
                  <h3 className="script-font text-3xl mb-2">{story.title}</h3>
                  <p className="text-sm text-white/80">{story.location} • {story.season}</p>
                </motion.div>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{story.couple}</p>
                <h3 className="text-xl text-primary group-hover:text-accent transition-colors duration-300">
                  {story.title}
                </h3>
                <p className="text-sm text-muted-foreground">{story.location} • {story.season}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
