import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence } from 'motion/react';
import { Loader } from './components/Loader';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Cursor } from './components/Cursor';
import { 
  Services, 
  WorkGrid, 
  Process, 
  Arsenal, 
  Stats, 
  Testimonials, 
  Contact, 
  Footer 
} from './components/Sections';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-black selection:bg-brand-orange selection:text-brand-black overflow-hidden border-[4px] border-brand-darkorange">
      <div className="grain" />
      <Cursor />
      
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <main>
          <Nav />
          <Hero />
          <Marquee />
          <Services />
          <WorkGrid />
          <Process />
          <Arsenal />
          <Stats />
          <Testimonials />
          <Contact />
          <Footer />
        </main>
      )}
    </div>
  );
}
