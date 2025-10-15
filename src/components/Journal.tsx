import { useState } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, ArrowRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'How to Choose Your Wedding Color Palette',
    excerpt: 'Creating a cohesive color story that reflects your personality and sets the tone for your celebration.',
    date: 'October 1, 2024',
    category: 'Planning Advice',
    image: 'https://images.unsplash.com/photo-1669134112565-e749a9b58d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwZmxvcmFsJTIwY2VudGVycGllY2V8ZW58MXx8fHwxNzYwMzU1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    title: 'Sarah & Michael: An Autumn Romance',
    excerpt: 'A celebration of timeless elegance in the heart of New York City, where warm autumn tones met modern sophistication.',
    date: 'September 20, 2024',
    category: 'Real Weddings',
    image: 'https://images.unsplash.com/photo-1618106494793-5bc98fc8e4c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMHdlZGRpbmclMjByZWNlcHRpb24lMjB0YWJsZXxlbnwxfHx8fDE3NjAzNTUzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    title: 'The Art of Selecting Your Wedding Florals',
    excerpt: 'Understanding seasonality, texture, and meaning to create floral arrangements that tell your story.',
    date: 'September 5, 2024',
    category: 'Design Tips',
    image: 'https://images.unsplash.com/photo-1644297794109-f72951477f40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwYm91cXVldCUyMGhhbmRzfGVufDF8fHx8MTc2MDM1NTM5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    title: 'Intimate Elopements: Small Celebrations, Big Impact',
    excerpt: 'Why more couples are choosing intimate ceremonies and how to make them unforgettable.',
    date: 'August 15, 2024',
    category: 'Trends',
    image: 'https://images.unsplash.com/photo-1595971138828-ec548f80982a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGdyb29tJTIwcG9ydHJhaXQlMjBzdW5zZXR8ZW58MXx8fHwxNzYwMzU1Mzk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    title: 'Emma & James: A Coastal Dream',
    excerpt: 'A breathtaking seaside affair in the Hamptons where the ocean breeze carried whispers of forever.',
    date: 'July 28, 2024',
    category: 'Real Weddings',
    image: 'https://images.unsplash.com/photo-1759610187365-90ef5d215105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwYmVhY2glMjB3ZWRkaW5nfGVufDF8fHx8MTc2MDM1NTM5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 6,
    title: 'Creating a Timeline That Works',
    excerpt: 'Essential tips for planning a wedding day flow that feels natural and unhurried.',
    date: 'July 10, 2024',
    category: 'Planning Advice',
    image: 'https://images.unsplash.com/photo-1584158531319-96912adae663?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2FrZSUyMGVsZWdhbnR8ZW58MXx8fHwxNzYwMzE5ODIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

const categories = ['All', 'Real Weddings', 'Planning Advice', 'Design Tips', 'Trends'];

export function Journal() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  return (
    <section className="min-h-screen pt-32 pb-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="script-font text-6xl md:text-7xl text-primary mb-6">
            The Journal
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Inspiration, advice, and stories from the world of weddings and celebrations.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition-colors duration-300 ${
                selectedCategory === category
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card text-muted-foreground hover:bg-secondary/30'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/5]">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="text-accent">{post.category}</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </span>
                </div>
                <h3 className="text-xl text-primary group-hover:text-accent transition-colors duration-300">
                  {post.title}
                </h3>
                <p className="text-muted-foreground">{post.excerpt}</p>
                <button className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors duration-300 group-hover:gap-3">
                  <span>Read More</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
