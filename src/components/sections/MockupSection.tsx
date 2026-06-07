// src/components/sections/MockupSection.tsx
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faMapPin,
  faCompass,
  faX,
  faHeart,
  
} from '@fortawesome/free-solid-svg-icons';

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

interface MockupSectionProps {
  activeCardIndex: number;
  swipeDirection: 'left' | 'right' | null;
  onSwipe: (dir: 'left' | 'right') => void;
  properties: Property[];
}

export const MockupSection: React.FC<MockupSectionProps> = ({
  activeCardIndex,
  swipeDirection,
  onSwipe,
  properties,
}) => {
  const current = properties[activeCardIndex];

  return (
    <section id="mockup" className="min-h-screen py-24 flex flex-col items-center justify-center px-6 md:px-12 relative bg-slate-950/20">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Text panel */}
        <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
          <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-xs text-cyan-400 font-mono">
            SWIPE DE PROXIMITÉ
          </div>

          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Trouvez votre pépite en quelques swipes.
          </h2>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Faites glisser à droite pour sauvegarder votre coup de cœur ou planifier une visite.
            Swipez à gauche pour passer au suivant dans votre périmètre géographique.
          </p>

          <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl flex items-start gap-4">
            <FontAwesomeIcon icon={faCompass} className="text-teal-400 text-lg mt-0.5" />
            <div className="text-left text-xs text-slate-400 space-y-1">
              <span className="font-bold text-slate-200 block">Indicateur 3D interactif</span>
              <span>
                La caméra 3D en arrière-plan met au point et illumine le bâtiment correspondant
                dans la ville numérique nearU pendant que vous swipez.
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-center lg:justify-start gap-3 pt-2">
            <button
              onClick={() => onSwipe('left')}
              className="p-5 bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 hover:border-red-500/50 rounded-full text-red-500 transition-all active:scale-90"
              title="Ignorer"
            >
              <FontAwesomeIcon icon={faX} className="text-lg" />
            </button>
            <button
              onClick={() => onSwipe('right')}
              className="p-5 bg-teal-500/15 hover:bg-teal-500/35 border border-teal-500/20 hover:border-teal-500/60 rounded-full text-teal-400 transition-all active:scale-90"
              title="Liker"
            >
              <FontAwesomeIcon icon={faHeart} className="text-lg" />
            </button>
          </div>
        </div>

        {/* Phone mockup */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-76.5 h-156 bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-[0_0_50px_rgba(20,184,166,0.15)] overflow-hidden">

            {/* Dynamic island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-50 flex items-center justify-center">
              <div className="w-12 h-1 bg-slate-950 rounded-full mb-1" />
              <div className="w-2.5 h-2.5 rounded-full bg-slate-950 absolute right-8 top-1.5" />
            </div>

            <div className="h-full w-full bg-slate-950 p-3 pt-8 flex flex-col justify-between relative">

              {/* Top bar */}
              <div className="flex justify-between items-center px-2 py-2 text-[10px] text-slate-400 font-mono tracking-wider">
                <div className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faMapPin} className="text-teal-400 text-[9px]" />
                  <span>DOUALA, AKWA</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span>nearU Live</span>
                </div>
              </div>

              {/* Cards */}
              <div className="flex-1 relative flex items-center justify-center overflow-hidden my-2">
                <AnimatePresence mode="wait">
                  {swipeDirection === 'left' && (
                    <motion.div
                      key="swipe-left"
                      initial={{ x: 0, opacity: 1, rotate: 0 }}
                      animate={{ x: -300, opacity: 0, rotate: -15 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0 z-20 pointer-events-none"
                    >
                      <div className="w-full h-full border border-red-500/50 rounded-2xl bg-red-900/20 backdrop-blur-md flex items-center justify-center text-red-500 font-black text-2xl">
                        IGNORÉ
                      </div>
                    </motion.div>
                  )}
                  {swipeDirection === 'right' && (
                    <motion.div
                      key="swipe-right"
                      initial={{ x: 0, opacity: 1, rotate: 0 }}
                      animate={{ x: 300, opacity: 0, rotate: 15 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0 z-20 pointer-events-none"
                    >
                      <div className="w-full h-full border border-teal-500/50 rounded-2xl bg-teal-900/20 backdrop-blur-md flex items-center justify-center text-teal-400 font-black text-2xl">
                        MATCH !
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  key={activeCardIndex}
                  initial={{ scale: 0.95, opacity: 0.5, y: 15 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 150 }}
                  className="absolute inset-0 bg-slate-900 rounded-3xl border border-white/10 flex flex-col justify-between overflow-hidden shadow-2xl"
                >
                  {/* Image */}
                  <div className="relative h-[65%] w-full bg-slate-800 overflow-hidden">
                    <img
                      src={current.imageUrl}
                      alt={current.title}
                      className="w-full h-full object-cover select-none"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 px-2 py-1 bg-teal-500 text-slate-950 font-mono text-[9px] font-black rounded-md">
                      {current.badge}
                    </span>
                    <span className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-md text-teal-300 font-mono text-[9px] font-black rounded-md border border-teal-500/20 flex items-center gap-1">
                      ★ {current.matchScore}% Match
                    </span>
                    <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent" />
                  </div>

                  {/* Info */}
                  <div className="p-4 pt-1 space-y-2 grow flex flex-col justify-center">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-white text-base tracking-tight leading-tight">
                        {current.title}
                      </h4>
                      <div className="text-teal-400 font-mono text-xs font-black">
                        {current.price}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <FontAwesomeIcon icon={faMapPin} className="text-teal-400 text-[9px]" />
                      <span>{current.district}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className="bg-slate-950/60 p-2 rounded-xl text-center border border-white/5">
                        <p className="text-[8px] font-mono text-slate-500 uppercase">Surface</p>
                        <p className="text-xs font-bold text-white font-mono mt-0.5">{current.surface}</p>
                      </div>
                      <div className="bg-slate-950/60 p-2 rounded-xl text-center border border-white/5">
                        <p className="text-[8px] font-mono text-slate-500 uppercase">Configuration</p>
                        <p className="text-xs font-bold text-white font-mono mt-0.5">{current.rooms}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom controls */}
              <div className="flex justify-center gap-4 py-2 border-t border-white/5 bg-slate-950/80">
                <button
                  onClick={() => onSwipe('left')}
                  className="w-11 h-11 rounded-full bg-slate-900 border border-white/10 hover:border-red-500/50 flex items-center justify-center text-red-400 transition-colors"
                >
                  <FontAwesomeIcon icon={faX} className="text-sm" />
                </button>
                <button
                  onClick={() => onSwipe('right')}
                  className="w-11 h-11 rounded-full bg-slate-900 border border-teal-500/30 hover:border-teal-400 flex items-center justify-center text-teal-400 transition-all animate-pulse"
                >
                  <FontAwesomeIcon icon={faHeart} className="text-sm" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
