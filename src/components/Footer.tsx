import { motion } from 'motion/react';
import { Instagram, Mail, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card py-16 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="script-font text-3xl text-primary mb-4">
              The Art of the Occasion
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Curating extraordinary moments for discerning couples who seek elegance, authenticity, and artistry.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:hello@artoftheoccasion.com"
                className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center text-primary hover:bg-accent hover:text-white transition-colors duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary mb-4">Explore</h4>
            <ul className="space-y-2">
              {['home', 'stories', 'services', 'about', 'journal', 'contact'].map((page) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-muted-foreground hover:text-accent transition-colors duration-300 capitalize"
                  >
                    {page === 'home' ? 'Home' : page === 'stories' ? 'Our Stories' : page.charAt(0).toUpperCase() + page.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-primary mb-4">Get in Touch</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a
                  href="mailto:hello@artoftheoccasion.com"
                  className="hover:text-accent transition-colors duration-300"
                >
                  hello@artoftheoccasion.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="hover:text-accent transition-colors duration-300"
                >
                  (555) 123-4567
                </a>
              </li>
              <li className="pt-2">New York, NY</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} The Art of the Occasion. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Crafted with <Heart size={14} className="text-accent" /> for love stories
          </p>
        </div>
      </div>
    </footer>
  );
}
