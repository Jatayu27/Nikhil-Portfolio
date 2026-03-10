import { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { PageTransition } from './components/PageTransition';
import { PageTransitionAlt } from './components/PageTransitionAlt';
import { PageTransitionSlide } from './components/PageTransitionSlide';
import { PageTransitionFade } from './components/PageTransitionFade';
import { PageTransitionRipple } from './components/PageTransitionRipple';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { FeaturedStories } from './components/FeaturedStories';
import { Process } from './components/Process';
import { BrandValues } from './components/BrandValues';
import { Testimonials } from './components/Testimonials';
import { InstagramShowcase } from './components/InstagramShowcase';
import { CTASection } from './components/CTASection';
import { StoriesGallery } from './components/StoriesGallery';
import { StoryDetail } from './components/StoryDetail';
import { Services } from './components/Services';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Journal } from './components/Journal';
import { Footer } from './components/Footer';
import { ThemeSelector } from './components/ThemeSelector';
import { TransitionType } from './components/TransitionSelector';
import { FloatingElements } from './components/FloatingElements';

type Page = 'home' | 'stories' | 'story-detail' | 'services' | 'about' | 'journal' | 'contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [nextPage, setNextPage] = useState<Page>('home');
  const [selectedStoryId, setSelectedStoryId] = useState<number | null>(null);
  const [transitionType, setTransitionType] = useState<TransitionType>('curtain');

  useEffect(() => {
    if (!isTransitioning) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentPage, isTransitioning]);

  const handleNavigate = (page: string) => {
    if (currentPage === page) return; // Don't transition if already on page
    
    setNextPage(page as Page);
    setIsTransitioning(true);

    // After curtain closes (1500ms), change page
    setTimeout(() => {
      setCurrentPage(page as Page);
      
      // After page changes, wait a bit then start opening curtain
      setTimeout(() => {
        setIsTransitioning(false);
      }, 200);
    }, 1500);
  };

  const handleViewStory = (id: number) => {
    setSelectedStoryId(id);
    handleNavigate('story-detail');
  };

  const handleBackToStories = () => {
    handleNavigate('stories');
  };

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen">
      {/* Creative Elements */}
      <FloatingElements />

      <Navigation 
        onNavigate={handleNavigate} 
        currentPage={currentPage}
      />

      {/* Page Transition Effect */}
      {transitionType === 'curtain' && <PageTransition isTransitioning={isTransitioning} />}
      {transitionType === 'iris' && <PageTransitionAlt isTransitioning={isTransitioning} />}
      {transitionType === 'slide' && <PageTransitionSlide isTransitioning={isTransitioning} />}
      {transitionType === 'fade' && <PageTransitionFade isTransitioning={isTransitioning} />}
      {transitionType === 'ripple' && <PageTransitionRipple isTransitioning={isTransitioning} />}

      {/* Home Page */}
      {currentPage === 'home' && (
        <>
          <Hero onExploreClick={() => handleNavigate('stories')} />
          <Philosophy />
          <Process />
          <FeaturedStories
            onViewStory={handleViewStory}
            onViewAll={() => handleNavigate('stories')}
          />
          <BrandValues />
          <Testimonials />
          <InstagramShowcase />
          <CTASection onContact={() => handleNavigate('contact')} />
        </>
      )}

      {/* Stories Gallery */}
      {currentPage === 'stories' && <StoriesGallery onViewStory={handleViewStory} />}

      {/* Story Detail */}
      {currentPage === 'story-detail' && selectedStoryId && (
        <StoryDetail storyId={selectedStoryId} onBack={handleBackToStories} />
      )}

      {/* Services */}
      {currentPage === 'services' && <Services onContact={() => handleNavigate('contact')} />}

      {/* About */}
      {currentPage === 'about' && <About onContact={() => handleNavigate('contact')} />}

      {/* Journal */}
      {currentPage === 'journal' && <Journal />}

      {/* Contact */}
      {currentPage === 'contact' && <Contact />}

      <Footer onNavigate={handleNavigate} />
      
      {/* Theme Selector */}
      <ThemeSelector />
    </div>
  );
}