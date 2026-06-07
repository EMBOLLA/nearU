// src/components/sections/HowItWorksSection.tsx
import React from 'react';
import { motion } from 'motion/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass,
  faHeart,
  faComment,
  faFilePen,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';

const STEPS = [
  {
    number: '01',
    icon: faMagnifyingGlass,
    title: 'Entrez votre quartier',
    description:
      'Indiquez votre zone de recherche. nearU géolocalise instantanément les biens disponibles à proximité et génère un deck personnalisé.',
    color: 'teal',
  },
  {
    number: '02',
    icon: faHeart,
    title: 'Swipez les biens',
    description:
      'Faites glisser à droite pour liker un logement, à gauche pour passer. Chaque swipe affine votre profil de recherche.',
    color: 'emerald',
  },
  {
    number: '03',
    icon: faComment,
    title: 'Chattez avec le bailleur',
    description:
      'Dès que le bailleur accepte votre profil, le chat s\'ouvre. Organisez la visite, posez vos questions en temps réel.',
    color: 'cyan',
  },
  {
    number: '04',
    icon: faFilePen,
    title: 'Signez et emménagez',
    description:
      'Confirmez la signature du bail dans l\'app. La commission nearU est calculée automatiquement et partagée entre les deux parties.',
    color: 'teal',
  },
];

const colorMap: Record<string, string> = {
  teal:    'text-teal-400 bg-teal-500/10 border-teal-500/20',
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  cyan:    'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
};

export const HowItWorksSection: React.FC = () => (
  <section id="how" className="py-24 md:py-36 px-6 md:px-12 relative overflow-hidden">

    {/* Ambient glow */}
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-teal-500/5 rounded-full blur-[150px] pointer-events-none" />

    <div className="max-w-6xl mx-auto relative">

      {/* Header */}
      <div className="text-center mb-20">
        <p className="text-xs font-mono font-bold tracking-widest text-teal-400 uppercase mb-4">
          En 4 étapes
        </p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
          Simple comme un swipe.
        </h2>
        <p className="mt-5 text-slate-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
          Du premier regard à la remise des clés, nearU vous accompagne à chaque étape sans friction.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="relative group"
          >
            {/* Connector arrow — desktop only */}
            {i < STEPS.length - 1 && (
              <div className="hidden lg:flex absolute top-10 -right-3 z-10 items-center justify-center w-6 h-6">
                <FontAwesomeIcon icon={faArrowRight} className="text-xs text-slate-600" />
              </div>
            )}

            <div className="h-full p-7 bg-white/3 border border-white/8 rounded-2xl hover:border-teal-500/25 hover:bg-white/5 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(20,184,166,0.08)]">
              {/* Step number */}
              <span className="text-xs font-mono font-bold text-slate-600 tracking-widest">
                {step.number}
              </span>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mt-4 mb-5 ${colorMap[step.color]}`}>
                <FontAwesomeIcon icon={step.icon} className="text-base" />
              </div>

              {/* Text */}
              <h3 className="text-base font-bold text-white mb-2 leading-tight">
                {step.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <a
          href="#conversion"
          className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 text-slate-950 font-bold rounded-full hover:bg-teal-400 transition-colors shadow-[0_0_30px_rgba(20,184,166,0.3)] text-sm"
        >
          <span>Commencer maintenant</span>
          <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
        </a>
      </div>
    </div>
  </section>
);
