// src/components/layout/Footer.tsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMapPin,
  faEnvelope,
  faShieldHeart,
  faArrowUpRightFromSquare,
  faBuildingUser,
  faUsers
} from '@fortawesome/free-solid-svg-icons';
import {
  faXTwitter,
  faLinkedinIn,
  faInstagram,
  faApple,
  faGooglePlay
} from '@fortawesome/free-brands-svg-icons';

const FOOTER_LINKS = {
  product: {
    title: 'Produit',
    links: [
      { label: 'Comment ça marche',  href: '#how'        },
      { label: 'Pour les locataires', href: '#mockup'     },
      { label: 'Pour les bailleurs',  href: '#bailleur'   },
      { label: 'Nos tarifs transparents', href: '#conversion' },
      { label: 'Télécharger l\'application',  href: '#conversion' },
    ],
  },
  company: {
    title: 'L\'aventure nearU',
    links: [
      { label: 'Notre histoire',     href: '#' },
      { label: 'Notre mission humaine', href: '#' },
      { label: 'Espace Presse',      href: '#' },
      { label: 'Rejoindre l\'équipe', href: '#', badge: 'On recrute' },
      { label: 'Le Blog Immo',       href: '#' },
    ],
  },
  legal: {
    title: 'Cadre Légal',
    links: [
      { label: 'Conditions d\'utilisation', href: '#' },
      { label: 'Respect de la vie privée',  href: '#' },
      { label: 'Mentions légales',          href: '#' },
      { label: 'Gestion des cookies',       href: '#' },
    ],
  },
  support: {
    title: 'Accompagnement',
    links: [
      { label: 'Centre d\'aide & FAQ', href: '#' },
      { label: 'Discuter avec l\'équipe', href: '#' },
      { label: 'Signaler un problème',   href: '#' },
      { label: 'Disponibilité des services', href: '#' },
    ],
  },
};

const CITIES = ['Yaoundé', 'Douala', 'Bafoussam', 'Bamenda', 'Ngaoundéré'];

const SOCIALS = [
  { icon: faXTwitter,   href: '#', label: 'Twitter' },
  { icon: faLinkedinIn,  href: '#', label: 'LinkedIn' },
  { icon: faInstagram, href: '#', label: 'Instagram' },
];

const STATS = [
  { icon: faUsers,        value: '+15 000',  label: 'Membres de la communauté' },
  { icon: faBuildingUser, value: '+3 200',   label: 'Logements chaleureux' },
  { icon: faMapPin,       value: '5 villes', label: 'Au plus près de vous' },
  { icon: faShieldHeart,  value: '100%',     label: 'Profils humains vérifiés' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-slate-950 border-t border-white/5 overflow-hidden">

      {/* Ligne lumineuse supérieure */}
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-teal-500/60 to-transparent" />

      {/* Halo d'ambiance en arrière-plan */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Bandeau des statistiques communautaires */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={s.icon} className="text-teal-400 text-sm" />
              </div>
              <div>
                <p className="text-xl font-black text-white tracking-tight">{s.value}</p>
                <p className="text-xs text-slate-400 font-medium">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contenu principal du Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Colonne Marque & Identité */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#hero" className="flex items-center gap-2 group w-fit">
              <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center font-black text-slate-900 text-xl transition-transform group-hover:scale-110">
                U
              </div>
              <span className="text-2xl font-black italic tracking-tight text-white">
                NEAR<span className="text-teal-400">U</span>
              </span>
            </a>

            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              La première communauté immobilière par swipe en Afrique centrale. 
              Trouvez ou louez en toute bienveillance, sans caution abusive ni dossiers papiers interminables.
            </p>

            {/* Villes de déploiement */}
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Présent dans votre quartier à
              </p>
              <div className="flex flex-wrap gap-2">
                {CITIES.map(city => (
                  <span
                    key={city}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-slate-300 font-medium hover:border-teal-500/40 hover:text-teal-400 transition-colors cursor-default"
                  >
                    <FontAwesomeIcon icon={faMapPin} className="text-[10px] text-teal-500" />
                    {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact direct */}
            <div className="space-y-2">
              <a
                href="mailto:hello@nearu.app"
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-teal-400 transition-colors w-fit"
              >
                <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
                hello@nearu.app
              </a>
            </div>

            {/* Réseaux Sociaux */}
            <div className="flex items-center gap-3">
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-teal-400 hover:border-teal-500/30 hover:bg-teal-500/10 transition-all"
                >
                  <FontAwesomeIcon icon={s.icon} className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Grille des Liens de Navigation */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(FOOTER_LINKS).map(([key, section]) => (
              <div key={key}>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-5">
                  {section.title}
                </p>
                <ul className="space-y-3">
                  {section.links.map(link => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="group flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        <span>{link.label}</span>
                        {'badge' in link && link.badge && (
                          <span className="px-2 py-0.5 bg-teal-500/20 border border-teal-500/30 rounded-full text-[9px] font-bold text-teal-400">
                            {link.badge}
                          </span>
                        )}
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[10px] opacity-0 group-hover:opacity-70 transition-opacity ml-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Zone Téléchargement & Copyright */}
      <div className="border-t border-white/5 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <p className="text-xs text-slate-500 font-medium hidden md:block">Télécharger l'application :</p>
            <div className="flex items-center gap-3">
              <a
                href="#conversion"
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/30 rounded-xl text-xs font-bold text-white transition-all"
              >
                <FontAwesomeIcon icon={faApple} className="text-sm" />
                App Store
              </a>
              <a
                href="#conversion"
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/30 rounded-xl text-xs font-bold text-white transition-all"
              >
                <FontAwesomeIcon icon={faGooglePlay} className="text-xs" />
                Google Play
              </a>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            © {new Date().getFullYear()} nearU. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
