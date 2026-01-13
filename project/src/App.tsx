import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Hero } from './components/Hero';
import { ITBerries } from './components/ITBerries';
import { Skills } from './components/Skills';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Track active section
      const sections = ['hero', 'about', 'skills', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section === 'hero' ? '' : section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="bg-[#f5f5f5] min-h-screen">
      {/* Fixed Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#0b0b0b] shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-8 py-4 flex items-center justify-end gap-4">
          <NavButton
            onClick={() => scrollToSection('about')}
            active={activeSection === 'about'}
          >
            About me
          </NavButton>
          <NavButton
            onClick={() => scrollToSection('skills')}
            active={activeSection === 'skills'}
          >
            Skills
          </NavButton>
          <NavButton
            onClick={() => scrollToSection('portfolio')}
            active={activeSection === 'portfolio'}
          >
            Portfolio
          </NavButton>
          <motion.button
            onClick={() => scrollToSection('contact')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"
          >
            CONTACT ME
          </motion.button>
        </div>
      </motion.nav>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Sections */}
      <div id="hero">
        <Hero scrollToSection={scrollToSection} />
      </div>
      <ITBerries />
      <Skills />
      <Portfolio />
      <Contact />

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: scrolled ? 1 : 0,
          scale: scrolled ? 1 : 0,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => scrollToSection('hero')}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-white text-black rounded-full shadow-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </div>
  );
}

// Navigation Button Component
interface NavButtonProps {
  onClick: () => void;
  active: boolean;
  children: React.ReactNode;
}

function NavButton({ onClick, active, children }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className="relative px-6 py-3 text-white hover:text-gray-300 transition-colors"
    >
      {children}
      {active && (
        <motion.div
          layoutId="activeNav"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
    </button>
  );
}