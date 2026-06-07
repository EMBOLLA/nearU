// src/components/sections/BailleurSection.tsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { BailleurWidget } from '../layout/BailleurWidget';

const CLAIMS = [
  'Diffusion instantanée dans le quartier ciblé',
  'Validation automatique des pièces d\'identité',
  'Suivi des dossiers et signature de baux réglementaires',
];

export const BailleurSection: React.FC = () => (
  <section id="bailleur" className="min-h-screen flex items-center justify-center lg:justify-end px-6 md:px-16 lg:px-32 relative">

    {/* Left text — desktop only */}
    <div className="absolute left-6 md:left-20 lg:left-32 top-1/4 max-w-md lg:max-w-xl pointer-events-none hidden lg:block">
      <p className="text-xs font-mono font-bold tracking-widest text-teal-400 uppercase">
        Pour les propriétaires
      </p>
      <h2 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight mt-3 text-white">
        Optimisez vos locations de quittance en ligne.
      </h2>
      <p className="text-slate-300 mt-6 text-sm lg:text-base leading-relaxed">
        Finis les loyers impayés et la prospection interminable. nearU présélectionne des locataires
        de confiance avec dossier garanti et coordonne automatiquement vos quittances mensuelles
        pour{' '}
        <strong className="text-white">0 FCFA de frais d'envoi</strong>.
      </p>
      <div className="mt-8 space-y-4">
        {CLAIMS.map((claim, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-teal-500/10 flex items-center justify-center border border-teal-500/20 text-teal-400 shrink-0">
              <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
            </div>
            <span className="text-xs text-slate-300 font-medium">{claim}</span>
          </div>
        ))}
      </div>
    </div>

    <BailleurWidget />
  </section>
);
