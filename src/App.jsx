import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero from './components/Hero';
import Atelier from './components/Atelier';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Differentials from './components/Differentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PropertyDossierModal from './components/PropertyDossierModal';
import ArchitecturalCursor from './components/ArchitecturalCursor';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introReady, setIntroReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [inquiryProject, setInquiryProject] = useState(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject]);

  const navigateTo = useCallback((selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.3 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleInquireFromModal = (project) => {
    setSelectedProject(null);
    setInquiryProject(project);
    setTimeout(() => {
      navigateTo('#contato');
    }, 150);
  };

  return (
    <>
      <ArchitecturalCursor />
      <Preloader onComplete={() => setIntroReady(true)} />
      <Header onNavigate={navigateTo} />

      <main>
        <Hero ready={introReady} onNavigate={navigateTo} />
        <Atelier onNavigate={navigateTo} />
        <Portfolio onSelectProject={setSelectedProject} />
        <Services />
        <Differentials />
        <Contact preselectedProject={inquiryProject} />
      </main>

      <Footer onNavigate={navigateTo} />

      <PropertyDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireFromModal}
      />
    </>
  );
}
