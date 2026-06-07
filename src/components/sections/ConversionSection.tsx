// src/components/sections/ConversionSection.tsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faApple, faGooglePlay } from '@fortawesome/free-brands-svg-icons';
import { QRCodeGenerator } from '../ui/QRCodeGenerator';

export const ConversionSection: React.FC = () => (
  <section id="conversion" className="py-24 md:py-32 bg-slate-950/90 backdrop-blur-2xl border-t border-white/10 relative overflow-hidden">

    {/* Top line */}
    <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-teal-500 to-transparent opacity-50" />

    {/* Glow */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-240 h-240 bg-teal-500/6 rounded-full blur-[120px] pointer-events-none" />

    <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative">

      {/* Left */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center font-black text-slate-950 text-xl">
            U
          </div>
          <span className="text-2xl font-black italic tracking-tight text-white">
            NEAR<span className="text-teal-400">U</span>
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Prêt à révolutionner votre recherche de logement ?
        </h3>

        <p className="text-slate-400 text-sm md:text-base leading-relaxed">
          Téléchargez gratuitement l'application en scannant le QR code ou en cliquant
          sur l'un des stores ci-dessous.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-3">
          {[
            { name: 'App Store', icon: faApple },
            { name: 'Google Play', icon: faGooglePlay }
          ].map(store => (
            <a
              key={store.name}
              href="#"
              onClick={e => { e.preventDefault(); alert(`Redirection vers ${store.name}...`); }}
              className="flex items-center justify-center gap-2.5 px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-colors"
            >
              <FontAwesomeIcon icon={store.icon} className="text-sm text-teal-400" />
              <span>{store.name}</span>
            </a>
          ))}
        </div>

        {/* Community badge */}
        <div className="flex items-center gap-3 pt-6">
          <div className="flex -space-x-1.5">
            {['A', 'K', 'U'].map((l, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-slate-950 bg-linear-to-br from-teal-500 to-slate-700 flex items-center justify-center text-[9px] font-black text-white"
              >
                {l}
              </div>
            ))}
          </div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
            +15 000 utilisateurs nous font confiance
          </span>
        </div>
      </div>

      {/* Right — QR */}
      <div className="flex justify-center md:justify-end">
        <QRCodeGenerator />
      </div>
    </div>
  </section>
);
