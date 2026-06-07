// src/App.tsx — nearU Landing Page
// Architecture en composants isolés

import { useState, useEffect } from 'react';
import { CanvasContainer }      from './three/CanvasContainer';
import { Navbar }               from './components/layout/Navbar';
import { Footer }               from './components/layout/Footer';
import { HeroSection }          from './components/sections/HeroSection';
import { BailleurSection }      from './components/sections/BailleurSection';
import { MockupSection }        from './components/sections/MockupSection';
import { HowItWorksSection }    from './components/sections/HowItWorksSection';
import { ConversionSection }    from './components/sections/ConversionSection';

// ── Données des propriétés ────────────────────────────────────
interface Property {
  id: number;
  title: string;
  price: string;
  district: string;
  surface: string;
  rooms: string;
  rating: string;
  imageUrl: string;
  badge: string;
  matchScore: number;
}

const PREMIUM_PROPERTIES: Property[] = [
  {
    id: 1,
    title: 'Le Mirage Sky-Loft',
    price: '450 000 FCFA',
    district: 'Akwa, Douala',
    surface: '120 m²',
    rooms: '3 pièces',
    rating: '4.9',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80',
    badge: 'VUE PANORAMIQUE',
    matchScore: 98,
  },
  {
    id: 2,
    title: 'Teal Residence Smart',
    price: '850 000 FCFA',
    district: 'Bonapriso, Douala',
    surface: '185 m²',
    rooms: '4 pièces',
    rating: '5.0',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80',
    badge: 'COUP DE CŒUR',
    matchScore: 95,
  },
  {
    id: 3,
    title: 'Studio Horizon Pro',
    price: '300 000 FCFA',
    district: 'Bastos, Yaoundé',
    surface: '75 m²',
    rooms: '2 pièces',
    rating: '4.8',
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=400&q=80',
    badge: 'IDÉAL CADRE',
    matchScore: 92,
  },
];

// ── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [swipeDirection, setSwipeDirection]   = useState<'left' | 'right' | null>(null);

  // Scroll → active card sync
  useEffect(() => {
    const handleScroll = () => {
      const scrollY     = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress    = totalHeight > 0 ? scrollY / totalHeight : 0;

      if      (progress < 0.65) setActiveCardIndex(0);
      else if (progress < 0.80) setActiveCardIndex(1);
      else                      setActiveCardIndex(2);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeDirection(direction);
    setTimeout(() => {
      setSwipeDirection(null);
      setActiveCardIndex(prev => (prev + 1) % PREMIUM_PROPERTIES.length);
    }, 400);
  };

  const handleSearch = (query: string) => {
    const targetScroll = document.documentElement.scrollHeight * 0.45;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    console.log('Search query:', query);
  };

  return (
    <div className="relative text-white font-sans antialiased bg-slate-950 min-h-screen overflow-x-hidden">

      {/* 3D canvas background */}
      <CanvasContainer />

      {/* Ambient gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#134e4a_0%,#020617_70%)] opacity-35 pointer-events-none -z-10" />
      <div className="absolute top-[8%] left-[12%] w-96 h-96 bg-teal-500/15 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-[40%] right-[10%] w-140 h-140 bg-blue-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* ── Layout ── */}
      <Navbar />

      <main>
        <HeroSection onSearch={handleSearch} />
        <BailleurSection />
        <MockupSection
          activeCardIndex={activeCardIndex}
          swipeDirection={swipeDirection}
          onSwipe={handleSwipe}
          properties={PREMIUM_PROPERTIES}
        />
        <HowItWorksSection />
        <ConversionSection />
      </main>

      <Footer />
    </div>
  );
}
