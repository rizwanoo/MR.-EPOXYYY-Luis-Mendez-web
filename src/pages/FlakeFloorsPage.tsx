import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { HERO_ASSETS, TRANSFORMATIONS, VERIFIED_MEDIA } from '../data/brandContent';
import { useApp } from '../context/AppContext';
import { BorderlessCta } from '../components/BorderlessCta';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

gsap.registerPlugin(ScrollTrigger);

export const FlakeFloorsPage: React.FC = () => {
  const { lang, navigate, openLightbox } = useApp();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.flake-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
      gsap.utils.toArray<HTMLElement>('.flake-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const flakeMedia = VERIFIED_MEDIA.filter((m) => m.category === 'flake');
  const installMedia = VERIFIED_MEDIA.filter((m) => m.category === 'installation');

  const copy =
    lang === 'en'
      ? {
          kicker: 'DECORATIVE FLAKE & CUSTOM FLOORING · @mr.epoxyyy',
          title: 'Architectural texture made for durability, grip, and effortless care.',
          sub: 'Poly-flake and custom colour floor systems installed across Puerto Rico for residential garages, patios, commercial interiors, and utility spaces.',
          cta: 'REQUEST A FLAKE FLOOR QUOTE',
          overviewKicker: 'MULTI-TONE FLAKE ARCHITECTURE',
          overviewHeading: 'Granite-inspired depth sealed under clear protection.',
          overviewBody:
            'Broadcast poly-flake systems combine a colour-matched base coat, decorative acrylic/vinyl flake texture, and a sealed protective topcoat—producing a refined, easy-to-clean surface suited for garages, residential interiors, and businesses.',
          transformKicker: 'VERIFIED BEFORE & AFTER TRANSFORMATIONS',
          transformHeading: 'Real Puerto Rico space transformations.',
          prepKicker: 'SURFACE PREPARATION & INSTALLATION',
          prepHeading: 'Diamond concrete profiling and clean job-site execution.',
        }
      : {
          kicker: 'PISOS DE HOJUELAS Y COLORES A MEDIDA · @mr.epoxyyy',
          title: 'Textura arquitectónica hecha para durar, resistir y limpiar con facilidad.',
          sub: 'Pisos en fleco decorativo y combinaciones de color instaladas en todo Puerto Rico para garajes, residencias, negocios y áreas de alto uso.',
          cta: 'SOLICITAR COTIZACIÓN EN FLECO',
          overviewKicker: 'ARQUITECTURA EN FLECO MULTITONO',
          overviewHeading: 'Profundidad mineral tipo granito sellada con protección transparente.',
          overviewBody:
            'Los sistemas de hojuelas decorativas combinan una base de color, dispersión de flecos acrílicos y sellador transparente—creando una superficie resistente y fácil de limpiar para garajes, casas y negocios.',
          transformKicker: 'TRANSFORMACIONES REALES ANTES Y DESPUÉS',
          transformHeading: 'Cambios reales realizados en Puerto Rico.',
          prepKicker: 'PREPARACIÓN DE SUPERFICIE E INSTALACIÓN',
          prepHeading: 'Pulido mecánico con diamante y ejecución limpia en obra.',
        };

  return (
    <div ref={rootRef}>
      {/* HERO — Zero tint natural daylight garage studio */}
      <section className="relative w-full min-h-[84vh] overflow-hidden flex items-start">
        <img
          src={HERO_ASSETS.flake}
          alt="Sunlit architectural residential studio garage with charcoal, silver, and ivory decorative flake epoxy floor"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-36 sm:pt-40 lg:pt-44 pb-16">
          <div className="max-w-2xl">
            <p className="flake-hero-item text-xs font-extrabold tracking-[0.18em] uppercase text-[#C81922] [text-shadow:0_1px_12px_rgba(250,248,242,0.96)]">
              {copy.kicker}
            </p>
            <h1 className="flake-hero-item font-display font-extrabold text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.98] tracking-[-0.02em] text-[#14181F] mt-3 [text-shadow:0_2px_22px_rgba(250,248,242,0.96)]">
              {copy.title}
            </h1>
            <p className="flake-hero-item mt-5 text-base md:text-lg font-medium text-[#14181F] leading-relaxed max-w-xl [text-shadow:0_1px_16px_rgba(250,248,242,0.96)]">
              {copy.sub}
            </p>
            <div className="flake-hero-item mt-9">
              <BorderlessCta
                label={copy.cta}
                onClick={() => navigate('/our-work', 'contact')}
                tone="crimson"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW & MACRO TEXTURE */}
      <section id="flake-overview" className="bg-[#FAF8F2] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flake-reveal">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
              {copy.overviewKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3 leading-[1.06]">
              {copy.overviewHeading}
            </h2>
            <p className="mt-6 text-base text-[#303A46]/80 leading-relaxed">{copy.overviewBody}</p>
          </div>
          <div className="lg:col-span-6 flake-reveal">
            <button
              type="button"
              onClick={() => openLightbox(flakeMedia[1])}
              className="block w-full overflow-hidden cursor-pointer group"
            >
              <img
                src="/assets/images/mr-epoxyyy/decorative-flake-flooring/flake-macro-granite-blend.jpg"
                alt="Macro detail of MR. EPOXYYY black, silver, and pearl decorative flake blend"
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER INTERACTIVE TRANSFORMATIONS */}
      <section id="flake-transformations" className="bg-[#FFFFFF] py-20 md:py-28 border-t border-[#303A46]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-14 flake-reveal">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2862A4]">
              {copy.transformKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3">
              {copy.transformHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 flake-reveal">
            {TRANSFORMATIONS.map((tr) => (
              <BeforeAfterSlider
                key={tr.id}
                beforeSrc={tr.beforeSrc}
                afterSrc={tr.afterSrc}
                beforeLabel={tr.beforeLabel[lang]}
                afterLabel={tr.afterLabel[lang]}
                title={tr.title[lang]}
                subtitle={tr.subtitle[lang]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* AUTHENTIC FLAKE GALLERY & PREP */}
      <section id="flake-textures" className="bg-[#EDF2F5] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-14 flake-reveal">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
              {copy.prepKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3">
              {copy.prepHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 flake-reveal">
            {[...flakeMedia, ...installMedia].map((item, idx) => (
              <article
                key={item.id}
                className={idx % 3 === 0 ? 'md:col-span-6' : 'md:col-span-3'}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(item)}
                  className="group relative block w-full overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title[lang]}
                    className={`w-full ${
                      idx % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'
                    } object-cover transition-transform duration-500 group-hover:scale-[1.02]`}
                  />
                  {item.videoSrc && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#FAF8F2]/92 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase text-[#303A46]">
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Reel' : 'Video'}</span>
                    </span>
                  )}
                </button>
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B87950] mt-3">
                  {item.sourceNote[lang]}
                </p>
                <h3 className="font-display text-xl font-bold text-[#303A46] mt-1">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-[#7B8996] mt-1">{item.caption[lang]}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-[#303A46]/15 flex flex-wrap items-center justify-between gap-6">
            <BorderlessCta
              label={copy.cta}
              onClick={() => navigate('/our-work', 'contact')}
              tone="blue"
            />
            <BorderlessCta
              label={lang === 'en' ? 'SEE ALL PROJECTS' : 'VER TODOS LOS PROYECTOS'}
              onClick={() => navigate('/our-work')}
              tone="slate"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
