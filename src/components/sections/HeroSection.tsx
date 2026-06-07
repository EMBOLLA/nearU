// src/components/sections/HeroSection.tsx
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMapPin,
  faLocationArrow,
  faCircleCheck,
  faBuildingUser,
  faChevronRight,
  faCircleNotch
} from '@fortawesome/free-solid-svg-icons';

interface HeroSectionProps {
  onSearch: (query: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFeedback, setSearchFeedback] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchFeedback(`Quartier "${searchQuery}" géolocalisé. Connexion au réseau local nearU...`);
    setTimeout(() => {
      setSearchFeedback('');
      onSearch(searchQuery);
    }, 1500);
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24">
      <div className="max-w-4xl mx-auto text-center space-y-8">

        {/* Promo pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-500/10 border border-teal-500/20 rounded-full text-xs text-teal-400 font-mono tracking-wider">
          <FontAwesomeIcon icon={faCircleNotch} className="text-[11px] animate-spin" />
          <span>PREMIÈRE APPLICATION DE GESTION IMMOBILIÈRE PAR SWIPE</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none text-white">
          VOTRE VILLE,{' '}
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-400 to-emerald-400">
            SANS FRICTION.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Trouvez ou louez votre bien immobilier par quartier, sans caution abusive ni dossier physique
          interminable. Glissez vers la droite, matchez, emménagez.
        </p>

        {/* Search bar */}
        <div className="relative max-w-lg mx-auto">
          <div className="absolute inset-0 bg-teal-500/20 blur-xl rounded-full" />
          <form
            onSubmit={handleSearch}
            className="relative flex items-center p-2 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full focus-within:border-teal-500/50 transition-all shadow-lg"
          >
            <div className="pl-4 pr-2 shrink-0">
              <FontAwesomeIcon icon={faMapPin} className="text-teal-400 text-base" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Entrez votre quartier (ex: Akwa, Bastos...)"
              className="w-full bg-transparent py-3 text-sm md:text-base text-white outline-none placeholder-slate-500"
            />
            <button
              type="submit"
              className="px-6 md:px-8 py-3.5 bg-teal-500 text-slate-950 font-bold rounded-full flex items-center gap-2 transition-all text-xs md:text-sm shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:bg-teal-400"
            >
              <span>Explorer</span>
              <FontAwesomeIcon icon={faLocationArrow} className="text-xs" />
            </button>
          </form>
        </div>

        {/* Feedback */}
        {searchFeedback && (
          <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 border border-teal-500/30 rounded-xl text-xs font-mono text-teal-300">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
            <span>{searchFeedback}</span>
          </div>
        )}

        {/* Trust badges */}
        <div className="pt-8 flex flex-wrap justify-center gap-6 md:gap-10 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-2">
            <FontAwesomeIcon icon={faCircleCheck} className="text-teal-400 text-sm" />
            Dossier 100% numérique
          </span>
          <span className="flex items-center gap-2">
            <FontAwesomeIcon icon={faBuildingUser} className="text-teal-400 text-sm" />
            Zéro frais d'agence
          </span>
          <span className="flex items-center gap-2">
            <FontAwesomeIcon icon={faMapPin} className="text-teal-400 text-sm" />
            Tri ultra-localisé
          </span>
        </div>

        {/* Scroll hint */}
        <div className="pt-12 animate-bounce">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            Défilez pour découvrir
          </p>
          <FontAwesomeIcon icon={faChevronRight} className="text-slate-500 text-xs rotate-90 mt-1" />
        </div>
      </div>
    </section>
  );
};
