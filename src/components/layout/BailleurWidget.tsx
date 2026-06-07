import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHouse, 
  faCircleCheck, 
  faZap,  
} from '@fortawesome/free-solid-svg-icons';


export const BailleurWidget: React.FC = () => {
  const [rent, setRent] = useState(250000); // base rent in FCFA
  const [tenantStyle, setTenantStyle] = useState<'any' | 'verified' | 'premium'>('verified');
  const [isInstantMatch, setIsInstantMatch] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Business simulation: match duration is faster if the rent is balanced, matching criteria filter real-time profiles
  const calculateMatchTime = () => {
    // eslint-disable-next-line no-useless-assignment
    let baseDays = 14;
    // Lower rent relative to standard (e.g. under 350,000) matches faster due to high demand
    if (rent < 200000) baseDays = 3;
    else if (rent < 400000) baseDays = 6;
    else if (rent < 800000) baseDays = 10;
    else baseDays = 15;

    // Instant match setting accelerates profiles
    if (isInstantMatch) {
      baseDays = Math.max(1, Math.round(baseDays * 0.4));
    }
    
    // Strict profiles add small validation delay
    if (tenantStyle === 'premium') {
      baseDays += 2;
    } else if (tenantStyle === 'verified') {
      baseDays = Math.max(1, baseDays - 1);
    }
    
    return baseDays;
  };

  const matchDays = calculateMatchTime();

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <div 
      id="bailleur-simulator-card" 
      className="p-8 md:p-10 rounded-[2.5rem] bg-white/3 backdrop-blur-3xl border border-white/10 shadow-2xl max-w-xl w-full hover:border-teal-500/30 transition-all duration-500 scale-100 hover:scale-[1.01]"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-teal-500/10 rounded-2xl border border-teal-500/20">
          <FontAwesomeIcon icon={faHouse} className="text-teal-400" />
        </div>
        <div>
          <h3 className="text-2xl font-black tracking-tight text-white">Simulateur nearU</h3>
          <p className="text-xs text-slate-400 font-mono">ESTIMATEUR BAILLEUR EN TEMPS RÉEL</p>
        </div>
      </div>

      {isSubmitted ? (
        <div className="py-12 text-center space-y-6 animate-fade-in">
          <div className="w-16 h-16 bg-teal-500/20 border border-teal-500/30 rounded-full flex items-center justify-center mx-auto text-teal-400 shadow-[0_0_20px_rgba(20,184,166,0.3)]">
            <FontAwesomeIcon icon={faCircleCheck} className="text-2xl" />
          </div>
          <div className="space-y-2">
            <h4 className="text-xl font-bold text-white">Bien paré à swiper !</h4>
            <p className="text-sm text-slate-300 max-w-sm mx-auto">
              Votre annonce a été pré-enregistrée. Téléchargez l'application mobile nearU pour valider et commencer à recevoir des candidats vérifiés.
            </p>
          </div>
          <div className="p-4 bg-slate-950/60 rounded-2xl border border-white/5 font-mono text-xs text-teal-400">
            QUARTIER ENREGISTRÉ • COMPTE PROVISOIRE ACTIF
          </div>
        </div>
      ) : (
        <form onSubmit={handlePublish} className="space-y-6">
          {/* Rent selection slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <label className="text-xs font-mono font-bold tracking-widest text-teal-400 uppercase">
                Loyer mensuel charges comprises
              </label>
              <span className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded-full border border-white/5 font-mono">
                FCFA / MOIS
              </span>
            </div>
            
            <div className="space-y-2 bg-slate-950/40 p-5 rounded-2xl border border-white/5">
              <input 
                id="input-rent-slider"
                type="range" 
                min="50000" 
                max="1200000" 
                step="10000" 
                value={rent} 
                onChange={(e) => setRent(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500 hover:accent-teal-400 transition-colors"
                style={{
                  background: `linear-gradient(to right, #14b8a6 ${((rent - 50000) / 1150000) * 100}%, #1e293b ${((rent - 50000) / 1150000) * 100}%)`
                }}
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>50k FCFA</span>
                <span>600k</span>
                <span>1.2M FCFA</span>
              </div>
              <div className="text-3xl md:text-4.5xl font-mono font-black text-white tracking-tight pt-1">
                {rent.toLocaleString('fr-FR')} <span className="text-sm font-sans font-normal text-slate-400">FCFA</span>
              </div>
            </div>
          </div>

          {/* Tenant selection details */}
          <div className="space-y-3">
            <label className="block text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
              Niveau de sélection des Locataires
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'any', label: 'Tous', desc: 'Matching large' },
                { key: 'verified', label: 'Dossier Validé', desc: 'Identité + Revenu vérifiés' },
                { key: 'premium', label: 'Score Premium', desc: 'Garanties max' }
              ].map((style) => (
                <button
                  key={style.key}
                  type="button"
                  onClick={() => setTenantStyle(style.key as typeof tenantStyle)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    tenantStyle === style.key 
                      ? 'bg-teal-500/10 border-teal-500/50 text-white shadow-[0_0_15px_rgba(20,184,166,0.15)]' 
                      : 'bg-slate-950/30 border-white/5 text-slate-400 hover:bg-slate-950/50 hover:border-white/10'
                  }`}
                >
                  <p className="text-xs font-bold font-sans">{style.label}</p>
                  <p className="text-[9px] text-slate-500 font-mono tracking-tighter truncate mt-0.5">{style.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Instant Match Option */}
          <div className="flex items-center justify-between p-4 bg-slate-950/20 rounded-2xl border border-white/5">
            <div className="flex items-start gap-3">
              <FontAwesomeIcon icon={faZap} className="text-teal-400 text-lg mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white mb-0.5">Matching Prioritaire Instantané</p>
                <p className="text-[10px] text-slate-400">Filtre et connecte de suite avec les locataires actifs du secteur.</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={isInstantMatch}
                onChange={(e) => setIsInstantMatch(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-slate-300 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-500 peer-checked:after:bg-slate-950"></div>
            </label>
          </div>

          {/* Interactive Live Metrics Output Table */}
          <div className="grid grid-cols-2 gap-3.5 pt-2">
            <div className="p-4 bg-teal-500/10 rounded-2xl border border-teal-500/20">
              <p className="text-[10px] uppercase text-teal-400 font-bold mb-1">Frais d'envoi NearU</p>
              <p className="text-2xl font-mono font-black text-teal-400">0 FCFA</p>
              <p className="text-[9px] text-teal-300/60 font-sans mt-1">Aucune commission prelevée.</p>
            </div>

            <div className="p-4 bg-slate-900/50 rounded-2xl border border-white/5">
              <p className="text-[10px] uppercase text-slate-500 font-bold mb-1 font-mono">Temps de Match</p>
              <p className="text-2xl font-mono font-black text-white mt-0.5">
                ~ {matchDays} {matchDays > 1 ? 'Jours' : 'Jour'}
              </p>
              <p className="text-[9px] text-slate-500 font-sans mt-1">Vitesse ultra-locale garantie.</p>
            </div>
          </div>

          {/* Action button */}
          <button 
            id="btn-publish-property"
            type="submit" 
            className="w-full py-4.5 bg-white text-slate-950 hover:bg-teal-400 font-bold rounded-2xl hover:text-slate-950 transition-colors shadow-lg hover:shadow-teal-500/10 active:scale-[0.98] cursor-pointer"
          >
            Publier mon bien gratuitement
          </button>
        </form>
      )}

      {/* Trust guarantees badge banner */}
      <div className="pt-4 flex items-center gap-4 border-t border-white/10 mt-4">
        <div className="w-16 h-16 bg-white p-1 rounded-xl flex items-center justify-center shrink-0">
           <div className="w-full h-full border-2 border-slate-950 flex flex-col items-center justify-center text-[6px] text-slate-950 font-black tracking-tighter">
             NEARU<br/>QR-SCAN
           </div>
        </div>
        <div className="grow text-left">
          <p className="text-xs text-slate-400 leading-tight italic">\"Plus de 1,200 bailleurs nous font déjà confiance à travers le quartier.\"</p>
        </div>
      </div>
    </div>
  );
};
