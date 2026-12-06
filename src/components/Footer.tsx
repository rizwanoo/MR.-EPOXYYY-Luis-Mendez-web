import React from 'react';
import { BRAND_INFO } from '../data/brandContent';
import { useApp } from '../context/AppContext';
import { BorderlessCta } from './BorderlessCta';

export const Footer: React.FC = () => {
  const { lang, setLang, navigate } = useApp();

  return (
    <footer className="bg-[#303A46] text-[#FAF8F2] border-t border-[#D3B77C]/30">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Brand column with prominent original logo */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <img
              src={BRAND_INFO.logoOriginal}
              alt="MR. EPOXY Floors & Coatings — Calidad que se nota"
              className="h-32 md:h-40 w-auto object-contain shadow-lg"
            />
            <p className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-[#FAF8F2] max-w-md">
              {BRAND_INFO.brandName} — {BRAND_INFO.ownerName}
            </p>
            <p className="text-sm md:text-base text-[#B7C1CA] leading-relaxed max-w-md">
              {lang === 'es' ? BRAND_INFO.spanishMotto : BRAND_INFO.englishMotto}
            </p>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D3B77C]">
              {BRAND_INFO.serviceArea[lang]}
            </p>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D3B77C] mb-2">
              {lang === 'en' ? 'NAVIGATION' : 'NAVEGACIÓN'}
            </p>
            {[
              { to: '/' as const, label: lang === 'en' ? 'Home' : 'Inicio' },
              {
                to: '/metallic-floors' as const,
                label: lang === 'en' ? 'Metallic Epoxy Floors' : 'Pisos Epóxicos Metálicos',
              },
              {
                to: '/flake-floors' as const,
                label: lang === 'en' ? 'Decorative Flake Floors' : 'Pisos de Hojuelas Decorativas',
              },
              {
                to: '/our-work' as const,
                label: lang === 'en' ? 'Our Work & Contact' : 'Proyectos y Contacto',
              },
            ].map((item) => (
              <button
                key={item.to}
                type="button"
                onClick={() => navigate(item.to)}
                className="text-left text-base text-[#FAF8F2]/90 hover:text-[#D3B77C] transition-colors py-1 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Direct Channels & Social */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D3B77C]">
              {lang === 'en' ? 'OFFICIAL CHANNELS' : 'CANALES OFICIALES'}
            </p>
            <p className="text-lg font-medium text-[#FAF8F2] tabular-nums">
              Tel: {BRAND_INFO.phoneDisplay}
            </p>
            <div className="flex flex-wrap gap-6 pt-1">
              <BorderlessCta
                label="INSTAGRAM @mr.epoxyyy"
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                tone="ivory"
              />
              <BorderlessCta
                label="THREADS @mr.epoxyyy"
                href={BRAND_INFO.threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                tone="ivory"
              />
            </div>

            <div className="pt-4">
              <BorderlessCta
                label={lang === 'en' ? 'REQUEST FREE ESTIMATE' : 'SOLICITAR ESTIMADO GRATIS'}
                onClick={() => navigate('/our-work', 'contact')}
                tone="ivory"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#FAF8F2]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B7C1CA]">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.brandName} · {BRAND_INFO.ownerName}.{' '}
            {lang === 'en' ? 'All rights reserved.' : 'Todos los derechos reservados.'}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer ${lang === 'en' ? 'text-[#D3B77C] font-semibold' : 'hover:text-white'}`}
            >
              English
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`cursor-pointer ${lang === 'es' ? 'text-[#D3B77C] font-semibold' : 'hover:text-white'}`}
            >
              Español
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
