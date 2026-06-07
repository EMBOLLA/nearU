// src/components/layout/Navbar.tsx
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#hero',       label: 'Vision'       },
    { href: '#bailleur',   label: 'Bailleurs'    },
    { href: '#mockup',     label: 'Application'  },
    { href: '#how',        label: 'Comment ça marche' },
    { href: '#conversion', label: 'Télécharger'  },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-xl border-b border-white/10 py-4'
          : 'bg-transparent py-5'
      } px-6 md:px-12`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        {/* <img src="/logo.png" alt="nearU Logo" className="w-28 md:w-32" /> */}

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-slate-400 hover:text-teal-400 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA - CHANGÉ ICI POUR LE TÉLÉCHARGEMENT DESKTOP */}
        <a
          href="/nearU-beta.apk"
          download="nearU-beta.apk"
          className="hidden md:flex items-center gap-1 px-5 py-2.5 bg-teal-500 text-slate-950 font-bold rounded-full text-xs hover:bg-teal-400 transition-colors shadow-[0_0_20px_rgba(20,184,166,0.3)]"
        >
          Télécharger la bêta
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-slate-400 hover:text-white transition-colors focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} className="w-5 h-5 text-base" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4 space-y-3">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm text-slate-300 hover:text-teal-400 transition-colors py-1 px-2"
            >
              {l.label}
            </a>
          ))}
          {/* CTA - CHANGÉ ICI POUR LE TÉLÉCHARGEMENT MOBILE */}
          <a
            href="/nearU-beta.apk"
            download="nearU-beta.apk"
            className="block mt-2 px-4 py-2.5 bg-teal-500 text-slate-950 font-bold rounded-full text-sm text-center"
            onClick={() => setMenuOpen(false)}
          >
            Télécharger la bêta
          </a>
        </div>
      )}
    </header>
  );
};
