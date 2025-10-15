import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check, Sparkles, Heart } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { AestheticSelector } from './AestheticSelector';

const aestheticOptions = [
  {
    id: 'bohemian',
    title: 'Bohemian & Rustic',
    image: 'https://images.unsplash.com/photo-1664404636987-5ce23d6d7ce8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBib2hlbWlhbiUyMHdlZGRpbmd8ZW58MXx8fHwxNzYwMzU1Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'classic',
    title: 'Classic & Timeless',
    image: 'https://images.unsplash.com/photo-1729603370273-facc0600d259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwdGltZWxlc3MlMjB3ZWRkaW5nJTIwdmVudWV8ZW58MXx8fHwxNzYwMzU1Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'modern',
    title: 'Modern & Minimalist',
    image: 'https://images.unsplash.com/photo-1692897507174-18888393e47f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsaXN0JTIwd2VkZGluZ3xlbnwxfHx8fDE3NjAzNTUzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'romantic',
    title: 'Romantic & Garden',
    image: 'https://images.unsplash.com/photo-1669134112565-e749a9b58d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3ZWRkaW5nJTIwZmxvcmFsJTIwY2VudGVycGllY2V8ZW58MXx8fHwxNzYwMzU1Mzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'coastal',
    title: 'Coastal & Breezy',
    image: 'https://images.unsplash.com/photo-1759610187365-90ef5d215105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwYmVhY2glMjB3ZWRkaW5nfGVufDF8fHx8MTc2MDM1NTM5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'dark',
    title: 'Dark & Moody',
    image: 'https://images.unsplash.com/photo-1605101417781-b069480f938a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbW9vZHklMjB3ZWRkaW5nJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NjAzNTUzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export function Contact() {
  const [step, setStep] = useState(1);
  const [selectedAesthetics, setSelectedAesthetics] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    names: '',
    email: '',
    phone: '',
    date: '',
    location: '',
    guestCount: '',
    budget: '',
    story: '',
    favoriteMemory: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleAesthetic = (id: string) => {
    setSelectedAesthetics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the data to a backend
    console.log('Form submitted:', { ...formData, aesthetics: selectedAesthetics });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="min-h-screen pt-32 pb-24 px-6 bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl text-center"
        >
          <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-accent" />
          </div>
          <h2 className="script-font text-5xl text-primary mb-6">Thank You!</h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            We're so excited to learn about your love story. We'll be in touch within 48 hours to schedule your complimentary consultation. In the meantime, feel free to explore our portfolio for inspiration.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setStep(1);
              setSelectedAesthetics([]);
              setFormData({
                names: '',
                email: '',
                phone: '',
                date: '',
                location: '',
                guestCount: '',
                budget: '',
                story: '',
                favoriteMemory: '',
              });
            }}
            className="text-primary hover:text-accent transition-colors duration-300"
          >
            Submit Another Inquiry
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="min-h-screen pt-32 pb-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-32 h-px bg-accent mx-auto mb-8"
          />
          <h1 className="script-font text-6xl md:text-7xl text-primary mb-6">
            Begin Your Story
          </h1>
        </motion.div>

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mb-12">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`h-1 w-16 rounded-full transition-colors duration-300 ${
                num <= step ? 'bg-accent' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* Step 1: Dream Aesthetic */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-center mb-12">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6"
                  >
                    <Sparkles className="w-8 h-8 text-accent" />
                  </motion.div>
                  <h3 className="script-font text-4xl text-primary mb-4">
                    What is your dream aesthetic?
                  </h3>
                  <p className="text-muted-foreground max-w-lg mx-auto mb-6">
                    Select all styles that resonate with your vision
                  </p>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-24 h-px bg-accent mx-auto"
                  />
                </div>

                <AestheticSelector
                  options={aestheticOptions}
                  selected={selectedAesthetics}
                  onToggle={toggleAesthetic}
                />

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={selectedAesthetics.length === 0}
                    className="bg-primary text-white px-10 py-4 rounded-full hover:bg-accent transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Event Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mx-auto"
              >
                <h3 className="text-2xl text-primary mb-8 text-center">
                  Tell us about your celebration
                </h3>

                <div className="space-y-6 mb-12">
                  <div>
                    <Label htmlFor="names">Your Names</Label>
                    <Input
                      id="names"
                      value={formData.names}
                      onChange={(e) => setFormData({ ...formData, names: e.target.value })}
                      placeholder="Jane & John"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@example.com"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="date">Wedding Date (or Timeframe)</Label>
                      <Input
                        id="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        placeholder="June 2025"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="City or Region"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="guestCount">Estimated Guest Count</Label>
                      <Input
                        id="guestCount"
                        value={formData.guestCount}
                        onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                        placeholder="50-100"
                      />
                    </div>
                    <div>
                      <Label htmlFor="budget">Budget Range</Label>
                      <Input
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        placeholder="$50,000 - $100,000"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-8 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-300"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="bg-primary text-white px-10 py-4 rounded-full hover:bg-accent transition-colors duration-300"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Your Story */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mx-auto"
              >
                <h3 className="text-2xl text-primary mb-8 text-center">
                  Share your story
                </h3>

                <div className="space-y-6 mb-12">
                  <div>
                    <Label htmlFor="story">Tell us your love story</Label>
                    <Textarea
                      id="story"
                      value={formData.story}
                      onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                      placeholder="How did you meet? What makes your relationship special?"
                      rows={6}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="favoriteMemory">What is your favorite memory together?</Label>
                    <Textarea
                      id="favoriteMemory"
                      value={formData.favoriteMemory}
                      onChange={(e) =>
                        setFormData({ ...formData, favoriteMemory: e.target.value })
                      }
                      placeholder="Share a moment that captures your love..."
                      rows={4}
                    />
                  </div>
                </div>

                <div className="flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-8 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors duration-300"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-primary text-white px-10 py-4 rounded-full hover:bg-accent transition-colors duration-300"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center text-muted-foreground"
        >
          <p className="mb-2">
            Prefer to reach out directly? Email us at{' '}
            <a
              href="mailto:hello@artoftheoccasion.com"
              className="text-accent hover:underline"
            >
              hello@artoftheoccasion.com
            </a>
          </p>
          <p>We typically respond within 48 hours.</p>
        </motion.div>
      </div>
    </section>
  );
}
