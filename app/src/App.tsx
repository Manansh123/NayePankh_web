import { useState, useEffect, useCallback } from 'react';
import { useLenis } from './hooks/useLenis';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import WelcomeBanner from './sections/WelcomeBanner';
import Vision from './sections/Vision';
import JoinTeam from './sections/JoinTeam';
import FounderQuote from './sections/FounderQuote';
import SupportInfo from './sections/SupportInfo';
import ImpactGallery from './sections/ImpactGallery';
import OurCertificates from './sections/OurCertificates';
import NewspaperRecognition from './sections/NewspaperRecognition';
import Footer from './sections/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Initialize Lenis smooth scroll
  useLenis();

  // Check for saved dark mode preference
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
      setDarkMode(true);
    }
  }, []);

  // Apply dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />
      <About />
      <ImpactGallery />
      <WelcomeBanner />
      <Vision />
      <OurCertificates />
      <NewspaperRecognition />
      <JoinTeam />
      <FounderQuote />
      <SupportInfo />
      <Footer />
    </div>
  );
}
