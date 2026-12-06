import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_INFO, type PageRoute } from '../data/brandContent';
import { useApp } from '../context/AppContext';
import { BorderlessCta } from './BorderlessCta';

export const Navbar: React.FC = () => {
  const { route, lang, setLang, navigate } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'metallic' | 'flake' | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (to: PageRoute, hash?: string) => {
    setMobileOpen(false);
    setOpenMenu(null);
    navigate(to, hash);
  };

  const navLabels = {
    home: lang === 'en' ? 'HOME' : 'INICIO',
    metallic: lang === 'en' ? 'METALLIC FLOORS' : 'PISOS METÁLICOS',
    flake: lang === 'en' ? 'FLAKE FLOORS' : 'PISOS DE HOJUELAS',
    work: lang === 'en' ? 'OUR WORK' : 'PROYECTOS',
    contact: lang === 'en' ? 'CONTACT' : 'CONTACTO',
    cta: lang === 'en' ? 'GET A FLOOR QUOTE' : 'SOLICITAR COTIZACIÓN',
  };

  const metallicSub =
    lang === 'en'
      ? [
          { label: 'Metallic Finishes', hash: 'metallic-overview' },
          { label: 'Marble-Effect Floors', hash: 'metallic-gallery' },
          { label: 'Custom Pigments & Countertops', hash: 'metallic-pigments' },
          { label: 'Residential & Commercial', hash: 'metallic-applications' },
        ]
      : [
          { label: 'Acabados Metálicos', hash: 'metallic-overview' },
          { label: 'Efecto Mármol', hash: 'metallic-gallery' },
          { label: 'Pigmentos y Topes', hash: 'metallic-pigments' },
          { label: 'Residencial y Comercial', hash: 'metallic-applications' },
        ];

  const flakeSub =
    lang === 'en'
      ? [
          { label: 'Poly Flake Systems', hash: 'flake-overview' },
          { label: 'Before & After Transformations', hash: 'flake-transformations' },
          { label: 'Custom Blends & Prep', hash: 'flake-textures' },
        ]
      : [
          { label: 'Sistemas en Fleco', hash: 'flake-overview' },
          { label: 'Transformaciones Antes y Después', hash: 'flake-transformations' },
          { label: 'Mezclas y Preparación', hash: 'flake-textures' },
        ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out ${
        scrolled || mobileOpen
          ? 'bg-[#FAF8F2]/96 backdrop-blur-md border-b border-[#14181F]/12 py-2.5 shadow-[0_6px_28px_rgba(20,24,31,0.06)]'
          : 'bg-transparent py-3.5 md:py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex items-center justify-between gap-6">
        {/* Zone 1: Noticeably LARGE original MR. EPOXY Floors & Coatings logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          aria-label="MR. EPOXYYY Home"
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-[#C81922] focus-visible:outline-offset-4"
        >
          <img
            src={BRAND_INFO.logoOriginal}
            alt="MR. EPOXY Floors & Coatings — Calidad que se nota"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled
                ? 'h-14 md:h-[68px] shadow-sm'
                : 'h-16 sm:h-20 md:h-24 lg:h-[100px] shadow-[0_8px_26px_rgba(20,24,31,0.22)]'
            }`}
          />
        </a>

        {/* Zone 2: Hard, crisp single-line navigation links */}
        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'Navegación principal'}
          className="hidden lg:flex items-center gap-7 text-[13px] font-bold tracking-[0.11em] text-[#14181F] [text-shadow:0_1px_12px_rgba(250,248,242,0.88)]"
        >
          <button
            type="button"
            onClick={() => handleNav('/')}
            className={`relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#C81922] ${
              route === '/' ? 'text-[#C81922]' : ''
            }`}
          >
            {navLabels.home}
            {route === '/' && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C81922]" />
            )}
          </button>

          {/* METALLIC FLOORS with hover bridge dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('metallic')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'metallic'}
              onClick={() => handleNav('/metallic-floors')}
              className={`relative py-2 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#C81922] ${
                route === '/metallic-floors' ? 'text-[#C81922]' : ''
              }`}
            >
              <span>{navLabels.metallic}</span>
              <ChevronDown className="w-3.5 h-3.5 stroke-[2.25] opacity-80" aria-hidden="true" />
              {route === '/metallic-floors' && (
                <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C81922]" />
              )}
            </button>

            {openMenu === 'metallic' && (
              <div className="absolute left-0 top-full pt-3 w-72 z-50">
                <div className="bg-[#FAF8F2] border-t-2 border-[#C81922] shadow-[0_18px_40px_rgba(20,24,31,0.16)] py-3 px-5 flex flex-col">
                  {metallicSub.map((item) => (
                    <button
                      key={item.hash}
                      type="button"
                      onClick={() => handleNav('/metallic-floors', item.hash)}
                      className="group flex items-center justify-between text-left text-[13px] font-semibold tracking-normal text-[#14181F] hover:text-[#C81922] py-2.5 border-b border-[#14181F]/10 last:border-none cursor-pointer transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* FLAKE FLOORS with hover bridge dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('flake')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'flake'}
              onClick={() => handleNav('/flake-floors')}
              className={`relative py-2 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#C81922] ${
                route === '/flake-floors' ? 'text-[#C81922]' : ''
              }`}
            >
              <span>{navLabels.flake}</span>
              <ChevronDown className="w-3.5 h-3.5 stroke-[2.25] opacity-80" aria-hidden="true" />
              {route === '/flake-floors' && (
                <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C81922]" />
              )}
            </button>

            {openMenu === 'flake' && (
              <div className="absolute left-0 top-full pt-3 w-72 z-50">
                <div className="bg-[#FAF8F2] border-t-2 border-[#C81922] shadow-[0_18px_40px_rgba(20,24,31,0.16)] py-3 px-5 flex flex-col">
                  {flakeSub.map((item) => (
                    <button
                      key={item.hash}
                      type="button"
                      onClick={() => handleNav('/flake-floors', item.hash)}
                      className="group flex items-center justify-between text-left text-[13px] font-semibold tracking-normal text-[#14181F] hover:text-[#C81922] py-2.5 border-b border-[#14181F]/10 last:border-none cursor-pointer transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('/our-work')}
            className={`relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#C81922] ${
              route === '/our-work' ? 'text-[#C81922]' : ''
            }`}
          >
            {navLabels.work}
            {route === '/our-work' && (
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C81922]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('/our-work', 'contact')}
            className="relative py-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#C81922]"
          >
            {navLabels.contact}
          </button>
        </nav>

        {/* Zone 3: Language switch & Hard Crimson Borderless CTA */}
        <div className="flex items-center gap-5 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#14181F] [text-shadow:0_1px_10px_rgba(250,248,242,0.88)]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer py-1 px-1 transition-colors ${
                lang === 'en' ? 'text-[#C81922] underline underline-offset-4 decoration-2' : 'text-[#5C6875] hover:text-[#14181F]'
              }`}
            >
              EN
            </button>
            <span className="text-[#7B8996]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`cursor-pointer py-1 px-1 transition-colors ${
                lang === 'es' ? 'text-[#C81922] underline underline-offset-4 decoration-2' : 'text-[#5C6875] hover:text-[#14181F]'
              }`}
            >
              ES
            </button>
          </div>

          <div className="hidden md:block">
            <BorderlessCta
              label={navLabels.cta}
              onClick={() => handleNav('/our-work', 'contact')}
              tone="crimson"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 text-[#14181F] cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF8F2] border-t border-[#14181F]/12 px-6 py-7 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="text-left font-display text-2xl font-extrabold text-[#14181F] py-1 cursor-pointer hover:text-[#C81922]"
          >
            {navLabels.home}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/metallic-floors')}
            className="text-left font-display text-2xl font-extrabold text-[#14181F] py-1 cursor-pointer hover:text-[#C81922]"
          >
            {navLabels.metallic}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/flake-floors')}
            className="text-left font-display text-2xl font-extrabold text-[#14181F] py-1 cursor-pointer hover:text-[#C81922]"
          >
            {navLabels.flake}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/our-work')}
            className="text-left font-display text-2xl font-extrabold text-[#14181F] py-1 cursor-pointer hover:text-[#C81922]"
          >
            {navLabels.work}
          </button>
          <button
            type="button"
            onClick={() => handleNav('/our-work', 'contact')}
            className="text-left font-display text-2xl font-extrabold text-[#14181F] py-1 cursor-pointer hover:text-[#C81922]"
          >
            {navLabels.contact}
          </button>
          <div className="pt-4 border-t border-[#14181F]/12">
            <BorderlessCta
              label={navLabels.cta}
              onClick={() => handleNav('/our-work', 'contact')}
              tone="crimson"
              size="lg"
            />
          </div>
        </div>
      )}
    </header>
  );
};
