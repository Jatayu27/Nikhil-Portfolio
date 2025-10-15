import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import { useRef } from 'react';

interface StoryDetailProps {
  storyId: number;
  onBack: () => void;
}

const storyData = {
  1: {
    title: 'An Autumn Romance in the City',
    couple: 'Sarah & Michael',
    location: 'New York City',
    date: 'October 14, 2024',
    description: 'In the heart of Manhattan, where the city never sleeps and dreams are made, Sarah and Michael chose to celebrate their love with an intimate urban elegance that captured the essence of both the season and the city they call home.',
    story: [
      'Sarah and Michael met at a gallery opening in Chelsea five years ago. Their love story unfolded against the backdrop of the city—late-night conversations in Brooklyn cafés, weekend walks through Central Park, and countless moments that made New York feel like home.',
      'For their wedding, they wanted to honor this connection. We designed an experience that brought the warmth of autumn into a modern, sophisticated space. Rich amber lighting, seasonal florals in burnt orange and deep burgundy, and touches of gold created an atmosphere that was both romantic and refined.',
      'Every detail was carefully curated—from the handwritten place cards to the vintage-inspired lounge areas where guests could relax and connect. The evening culminated in a spectacular first dance under string lights, with the Manhattan skyline twinkling in the background.',
    ],
    testimonial: '"Working with this team was like having a creative partner who truly understood our vision. They took our love for the city and transformed it into the most beautiful celebration we could have imagined." - Sarah & Michael',
    images: [
      'https://images.unsplash.com/photo-1618106494793-5bc98fc8e4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHdlZGRpbmclMjByZWNlcHRpb24lMjB0YWJsZXxlbnwxfHx8fDE3NjAzNTUzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1595971138828-ec548f80982a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGdyb29tJTIwcG9ydHJhaXQlMjBzdW5zZXR8ZW58MXx8fHwxNzYwMzU1Mzk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1644297794109-f72951477f40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwYm91cXVldCUyMGhhbmRzfGVufDF8fHx8MTc2MDM1NTM5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1584158531319-96912adae663?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FrZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzYwMzE5ODIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  // Add more stories as needed
};

export function StoryDetail({ storyId, onBack }: StoryDetailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const story = storyData[storyId as keyof typeof storyData] || storyData[1];

  return (
    <div ref={containerRef} className="min-h-screen pt-24 bg-background">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-28 left-6 z-40"
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-primary hover:text-accent transition-colors duration-300 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full"
        >
          <ArrowLeft size={20} />
          <span>Back to Stories</span>
        </button>
      </motion.div>

      {/* Hero Section with Parallax */}
      <div className="relative h-screen overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0">
          <ImageWithFallback
            src={story.images[0]}
            alt={story.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-background" />
        </motion.div>

        <div className="relative z-10 h-full flex items-end pb-24 px-6">
          <div className="max-w-4xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-white"
            >
              <p className="mb-4 text-lg">{story.couple}</p>
              <h1 className="script-font text-6xl md:text-7xl mb-6">{story.title}</h1>
              <div className="flex flex-wrap gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  <span>{story.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} />
                  <span>{story.date}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Story Content */}
      <div className="max-w-4xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-xl text-muted-foreground leading-relaxed italic">
            {story.description}
          </p>
        </motion.div>

        {story.story.map((paragraph, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="mb-8"
          >
            <p className="text-muted-foreground leading-relaxed">{paragraph}</p>
          </motion.div>
        ))}

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-16">
          {story.images.slice(1).map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="overflow-hidden rounded-lg aspect-[4/5]"
            >
              <ImageWithFallback
                src={image}
                alt={`${story.title} - Image ${index + 2}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-secondary/20 rounded-lg p-12 text-center"
        >
          <p className="script-font text-2xl md:text-3xl text-primary mb-4 leading-relaxed">
            {story.testimonial.split(' - ')[0].replace(/^"/, '').replace(/"$/, '')}
          </p>
          <p className="text-muted-foreground">
            — {story.testimonial.split(' - ')[1]}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
