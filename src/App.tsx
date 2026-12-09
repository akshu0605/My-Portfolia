import { useEffect, useState, lazy, Suspense } from 'react';
import { Toaster } from './components/ui/sonner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';

// Lazy loading components for better Vercel performance & smaller initial bundle
const About = lazy(() => import('./components/About').then((module) => ({ default: module.About })));
const Skills = lazy(() => import('./components/Skills').then((module) => ({ default: module.Skills })));
const Experience = lazy(() => import('./components/Experience').then((module) => ({ default: module.Experience })));
const Projects = lazy(() => import('./components/Projects').then((module) => ({ default: module.Projects })));
const Certifications = lazy(() => import('./components/Certifications').then((module) => ({ default: module.Certifications })));
const Education = lazy(() => import('./components/Education').then((module) => ({ default: module.Education })));
const Contact = lazy(() => import('./components/Contact').then((module) => ({ default: module.Contact })));

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="w-full h-32 flex items-center justify-center bg-background">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Mouse movement tracking for liquid glow effect
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty('--x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Simple visitor counter using localStorage
    const trackVisit = () => {
      try {
        const visits = parseInt(localStorage.getItem('portfolio_visits') || '0');
        localStorage.setItem('portfolio_visits', (visits + 1).toString());
      } catch (error) {
        console.error('Error tracking visit:', error);
      }
    };
    trackVisit();

    // Vanilla JavaScript Scroll Tracking
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden liquid-glow">
      <CustomCursor />

      {/* Scroll Progress Bar - JS Driven */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary to-secondary z-[100] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<LoadingFallback />}>
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}