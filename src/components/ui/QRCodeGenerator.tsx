// src/components/ui/QRCodeGenerator.tsx
import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faMobileScreenButton } from '@fortawesome/free-solid-svg-icons';

export const QRCodeGenerator: React.FC = () => {
  const [platform, setPlatform] = useState<'ios' | 'android'>('ios');
  const [scanned, setScanned] = useState(false);

  // Liens réels ou profonds vers les stores de nearU
  const storeLinks = {
    ios: 'https://apple.com',
    android: 'https://google.com'
  };

  const handleSimulateScan = () => {
    setScanned(true);
    setTimeout(() => {
      setScanned(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-slate-900/60 backdrop-blur-xl border border-white/5 rounded-3xl max-w-sm w-full text-center hover:border-teal-500/15 transition-all">
      {/* Sélecteur de plateforme */}
      <div className="flex bg-slate-950 p-1 rounded-xl mb-5 w-full">
        <button
          onClick={() => setPlatform('ios')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
            platform === 'ios' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          App Store
        </button>
        <button
          onClick={() => setPlatform('android')}
          className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
            platform === 'android' ? 'bg-teal-500 text-slate-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          Google Play
        </button>
      </div>

      {/* Zone du QR Code */}
      <div className="relative group cursor-pointer" onClick={handleSimulateScan}>
        
        {/* Conteneur du QR Code avec effet de lueur */}
        <div className="relative w-40 h-40 bg-white p-3 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-500/5 group-hover:shadow-teal-500/15 transition-shadow">
          
          {/* Ligne laser animée */}
          <div className="absolute left-2 right-2 h-1 bg-linear-to-r from-teal-500 to-cyan-400 blur-xs rounded animate-bounce shadow-[0_0_10px_#14b8a6] z-10" style={{ animationDuration: '3s' }} />

          {/* Véritable Générateur de QR Code SVG */}
          <QRCodeSVG
            value={storeLinks[platform]}
            size={136}
            bgColor="#FFFFFF"
            fgColor="#0F172A" // Slate-900 pour s'accorder à ta charte
            level="H" // Niveau de correction élevé pour permettre l'insertion du logo central
            imageSettings={{
              src: 'data:image/svg+xml;utf8,<svg xmlns="http://w3.org" viewBox="0 0 100 100"><rect width="100" height="100" rx="30" fill="%230d9488"/><text x="50" y="65" font-family="sans-serif" font-weight="900" font-size="55" fill="white" text-anchor="middle">U</text></svg>',
              x: undefined,
              y: undefined,
              height: 28,
              width: 28,
              excavate: true, // Coupe le QR code derrière le logo pour qu'il reste lisible
            }}
          />
        </div>

        {/* Feedback de scan simulé */}
        {scanned && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xs rounded-2xl flex flex-col items-center justify-center p-3 text-center animate-fade-in z-20">
            <FontAwesomeIcon icon={faCheck} className="text-2xl text-emerald-400 mb-1" />
            <p className="text-xs font-bold text-white">Lien Détecté !</p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">PLATEFORME: {platform.toUpperCase()}</p>
          </div>
        )}
      </div>

      <p className="text-[11px] font-mono text-slate-400 mt-4 tracking-wider uppercase">
        {platform === 'ios' ? 'Scannez pour iOS AppStore' : 'Scannez pour Google PlayStore'}
      </p>

      <button
        onClick={handleSimulateScan}
        className="mt-3 flex items-center gap-1.5 text-[10px] font-mono text-teal-400 hover:text-teal-300 bg-teal-500/5 px-2.5 py-1 rounded-full border border-teal-500/10 hover:border-teal-500/25 transition-all cursor-pointer"
      >
        <FontAwesomeIcon icon={faMobileScreenButton} className="text-[10px]" />
        <span>Simuler un scan</span>
      </button>
    </div>
  );
};
