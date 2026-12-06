import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { BRAND_INFO, HERO_ASSETS, TRANSFORMATIONS, VERIFIED_MEDIA } from '../data/brandContent';
import { useApp } from '../context/AppContext';
import { BorderlessCta } from '../components/BorderlessCta';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { lang, navigate, openLightbox } = useApp();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.to('.hero-parallax-img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.reveal-editorial').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const track = document.querySelector<HTMLElement>('.horizontal-process-track');
      if (track) {
        gsap.to(track, {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.horizontal-process-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const metallicSpotlight = VERIFIED_MEDIA.filter((m) => m.category === 'metallic').slice(0, 4);
  const flakeSpotlight = VERIFIED_MEDIA.filter((m) => m.category === 'flake');
  const processSequence = VERIFIED_MEDIA.filter(
    (m) => m.category === 'installation' || m.category === 'custom'
  );
  const garageTransform = TRANSFORMATIONS[0];

  const t =
    lang === 'en'
      ? {
          heroTitleA: 'FLOORS THAT MAKE',
          heroTitleB: 'A STATEMENT.',
          heroSub:
            'Premium metallic and decorative flake epoxy floors designed to transform your spaces with custom colour possibilities and distinctive finishes.',
          heroPrimary: 'EXPLORE OUR FLOORS',
          heroSecondary: 'REQUEST A QUOTE',
          heroNote: 'Architectural interior atmosphere · Puerto Rico installations by @mr.epoxyyy',
          storyKicker: 'CRAFTSMANSHIP & VISION',
          storyHeading: 'Built for durability, resistance, and custom colour expression.',
          storyBody:
            'Led by Luis Mendez (@mr.epoxyyy) across Puerto Rico, every floor begins with mechanical diamond preparation and finishes with hand-poured metallic depth or custom poly-flake texture—applied seamlessly over concrete, existing tile, or wood.',
          storyQuote: `"${BRAND_INFO.spanishMotto}"`,
          storyLink: 'ABOUT LUIS MENDEZ',
          metallicKicker: 'METALLIC EPOXY SYSTEMS',
          metallicHeading: 'Liquid mineral depth in gloss or matte.',
          metallicBody:
            'From commercial salons reflecting architectural LEDs to monochrome marble kitchens and one-day entryway transformations, our metallic installations turn everyday slabs into mirror-smooth centerpieces.',
          metallicCta: 'EXPLORE METALLIC FLOORS',
          flakeKicker: 'DECORATIVE FLAKE & TRANSFORMATIONS',
          flakeHeading: 'From worn concrete to seamless architectural texture.',
          flakeBody:
            'Multi-tone decorative poly-flake floors engineered for garages, workshops, utility spaces, and residential patios—featuring clean granite-like speckles and sealed resistance.',
          flakeCta: 'DISCOVER FLAKE FINISHES',
          processKicker: 'ON-SITE PROCESS & CUSTOM PIGMENTS',
          processHeading: 'Precision grinding, hand-mixed colour, and one-day execution.',
          whyKicker: 'VERIFIED STANDARDS',
          whyHeading: 'Why spaces across Puerto Rico trust MR. EPOXYYY.',
          socialKicker: 'LIVE BRAND CHANNELS',
          socialHeading: 'Follow actual installations on Instagram & Threads.',
          quoteHeading: 'Transform your space with the colour of your choice.',
          quoteSub: 'Free no-obligation estimates across Puerto Rico · Residential & Commercial.',
          quoteCta: 'REQUEST A QUOTE',
        }
      : {
          heroTitleA: 'PISOS QUE DEFINEN',
          heroTitleB: 'EL ESPACIO.',
          heroSub:
            'Pisos epóxicos metálicos y de hojuelas decorativas diseñados para transformar sus espacios con colores personalizados y acabados distintivos.',
          heroPrimary: 'EXPLORAR PISOS',
          heroSecondary: 'SOLICITAR COTIZACIÓN',
          heroNote: 'Inspiración arquitectónica · Instalaciones en Puerto Rico por @mr.epoxyyy',
          storyKicker: 'OFICIO Y VISIÓN',
          storyHeading: 'Hechos para durar, resistir y transformar cada espacio.',
          storyBody:
            'Dirigido por Luis Mendez (@mr.epoxyyy) en toda la isla de Puerto Rico, cada piso comienza con preparación mecánica con diamante y culmina en profundidad metálica vertida a mano o textura en fleco decorativo sobre cemento, losa o madera.',
          storyQuote: `"${BRAND_INFO.spanishMotto}"`,
          storyLink: 'CONOCER A LUIS MENDEZ',
          metallicKicker: 'PISOS EPÓXICOS METÁLICOS',
          metallicHeading: 'Profundidad mineral líquida en acabado brilloso o mate.',
          metallicBody:
            'Desde barberías comerciales que reflejan la iluminación arquitectónica hasta cocinas efecto mármol y entradas terminadas en un solo día.',
          metallicCta: 'VER PISOS METÁLICOS',
          flakeKicker: 'HOJUELAS DECORATIVAS Y TRANSFORMACIONES',
          flakeHeading: 'De losa desgastada a textura continua arquitectónica.',
          flakeBody:
            'Pisos en fleco decorativo de tonos personalizados para garajes, áreas de servicio y residencias, con acabado sellado fácil de limpiar.',
          flakeCta: 'VER PISOS DE HOJUELAS',
          processKicker: 'PROCESO EN OBRA Y PIGMENTOS',
          processHeading: 'Pulido de precisión, mezcla personalizada y entrega ágil.',
          whyKicker: 'ESTÁNDARES VERIFICADOS',
          whyHeading: 'Por qué elegir MR. EPOXYYY en Puerto Rico.',
          socialKicker: 'CANALES OFICIALES',
          socialHeading: 'Instalaciones reales en Instagram y Threads.',
          quoteHeading: 'Transforme su espacio con el color que desee.',
          quoteSub: 'Estimados gratis sin compromiso en todo Puerto Rico · Residencial y Comercial.',
          quoteCta: 'SOLICITAR COTIZACIÓN',
        };

  const verifiedPillars =
    lang === 'en'
      ? [
          {
            num: '01.',
            title: 'Concrete, Tile, or Wood Substrates',
            text: 'Prepared properly and installed directly over cement slabs, existing ceramic tile, or wood surfaces.',
          },
          {
            num: '02.',
            title: 'High-Gloss or Matte Finishes',
            text: 'Tailored metallic depth ranging from liquid-mirror gloss to understated architectural matte.',
          },
          {
            num: '03.',
            title: 'Custom Colour Selection',
            text: 'Pigments and decorative flake blends selected to match your cabinetry, lighting, and interior tone.',
          },
          {
            num: '04.',
            title: 'Single-Day Turnaround Available',
            text: 'Depending on floor area and substrate condition, complete metallic or flake systems can be completed in one day.',
          },
        ]
      : [
          {
            num: '01.',
            title: 'Sobre Cemento, Losa o Madera',
            text: 'Preparación mecánica adecuada para instalar directamente sobre concreto, losa existente o madera.',
          },
          {
            num: '02.',
            title: 'Terminado Brilloso o Mate',
            text: 'Profundidad metálica a medida, desde brillo tipo vidrio espejo hasta acabado mate contemporáneo.',
          },
          {
            num: '03.',
            title: 'Color a Su Elección',
            text: 'Pigmentos metálicos y combinaciones de hojuelas elegidas según su espacio, luz y diseño.',
          },
          {
            num: '04.',
            title: 'Instalación en Tan Solo Un Día',
            text: 'Según el tamaño y las condiciones del área, el sistema completo puede realizarse en un solo día.',
          },
        ];

  return (
    <div ref={rootRef}>
      {/* SECTION 1: ZERO-TINT FULL-WIDTH CINEMATIC HERO — OWNER WORKING & SMILING */}
      <section className="hero-section relative w-full min-h-[94vh] lg:min-h-screen overflow-hidden flex flex-col justify-between">
        {/* Untinted natural hero photograph — ZERO overlay, ZERO tint, ZERO dark filter */}
        <img
          src={HERO_ASSETS.home}
          alt="Luis Mendez (@mr.epoxyyy) smiling while hand-spreading a seamless champagne and silver metallic epoxy floor"
          className="hero-parallax-img absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-right md:object-center"
        />

        {/* Editorial headline positioned cleanly over the bright travertine/plaster left architectural wall */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-36 sm:pt-44 lg:pt-48 pb-10">
          <div className="max-w-xl lg:max-w-[54%]">
            <p className="hero-stagger text-xs md:text-[13px] font-extrabold tracking-[0.2em] uppercase text-[#C81922] [text-shadow:0_1px_14px_rgba(250,248,242,0.98)]">
              MR. EPOXY · {BRAND_INFO.tagline}
            </p>

            <h1 className="hero-stagger mt-3 font-display font-extrabold text-[clamp(2.75rem,5.5vw,4.9rem)] leading-[0.95] tracking-[-0.025em] text-[#14181F] [text-shadow:0_2px_26px_rgba(250,248,242,0.98),0_1px_4px_rgba(250,248,242,0.95)]">
              {t.heroTitleA}
              <br />
              {t.heroTitleB}
            </h1>

            <p className="hero-stagger mt-5 text-base md:text-[18px] font-medium text-[#14181F] leading-relaxed max-w-lg [text-shadow:0_1px_18px_rgba(250,248,242,0.98),0_0_8px_rgba(250,248,242,0.95)]">
              {t.heroSub}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-10">
              <BorderlessCta
                label={t.heroPrimary}
                onClick={() => navigate('/metallic-floors')}
                tone="crimson"
                size="lg"
              />
              <BorderlessCta
                label={t.heroSecondary}
                onClick={() => navigate('/our-work', 'contact')}
                tone="obsidian"
                size="lg"
              />
            </div>
          </div>
        </div>

        {/* Unboxed architectural bottom capability line — clean hairline dividers, zero cards */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-8 pt-4">
          <div className="hero-stagger flex flex-wrap items-center gap-x-8 gap-y-2 text-[11px] md:text-xs font-bold tracking-[0.14em] uppercase text-[#14181F] [text-shadow:0_1px_14px_rgba(250,248,242,0.98)]">
            <span>{lang === 'en' ? 'Metallic Epoxy · Gloss & Matte' : 'Epoxy Metálico · Brilloso o Mate'}</span>
            <span className="text-[#C81922]" aria-hidden="true">/</span>
            <span>{lang === 'en' ? 'Decorative Poly-Flake' : 'Pisos en Fleco Decorativo'}</span>
            <span className="text-[#C81922]" aria-hidden="true">/</span>
            <span>{lang === 'en' ? 'Concrete · Tile · Wood' : 'Cemento · Losa · Madera'}</span>
            <span className="text-[#C81922]" aria-hidden="true">/</span>
            <span>{BRAND_INFO.serviceArea[lang]}</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: BRAND INTRODUCTION & LUIS MENDEZ STORYTELLING (Asymmetric Split) */}
      <section className="bg-[#FAF8F2] py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 reveal-editorial">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
              {t.storyKicker} · {BRAND_INFO.handle}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-4 leading-[1.06]">
              {t.storyHeading}
            </h2>
            <blockquote className="mt-6 text-lg md:text-xl font-medium italic text-[#303A46]/85 border-t border-b border-[#D3B77C]/60 py-5">
              {t.storyQuote}
            </blockquote>
            <p className="mt-6 text-base text-[#303A46]/80 leading-relaxed max-w-xl">
              {t.storyBody}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <BorderlessCta
                label={t.storyLink}
                onClick={() => navigate('/our-work', 'about-luis')}
                tone="slate"
              />
              <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#7B8996]">
                {BRAND_INFO.serviceArea[lang]}
              </span>
            </div>
          </div>

          {/* Asymmetric overlapping authentic photographs of Luis Mendez & completed marble floor */}
          <div className="lg:col-span-6 reveal-editorial relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 overflow-hidden">
                <button
                  type="button"
                  onClick={() => openLightbox(VERIFIED_MEDIA[10])}
                  className="block w-full text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#2862A4]"
                >
                  <img
                    src="/assets/images/mr-epoxyyy/luis-mendez-photography/luis-mendez-on-marble-metallic-floor.jpg"
                    alt="Luis Mendez seated on a finished monochrome marble metallic epoxy floor"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </button>
                <p className="text-xs text-[#7B8996] mt-2.5">
                  {VERIFIED_MEDIA[10].sourceNote[lang]}
                </p>
              </div>
              <div className="col-span-4 pb-8">
                <img
                  src="/assets/images/mr-epoxyyy/luis-mendez-photography/luis-mendez-site-portrait.jpg"
                  alt="Luis Mendez on site during epoxy floor installation"
                  className="w-full aspect-[3/4] object-cover"
                />
                <p className="text-[11px] font-medium text-[#7B8996] mt-2">
                  Luis Mendez · @mr.epoxyyy
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: METALLIC EPOXY EDITORIAL SHOWCASE (White canvas, open architectural masonry) */}
      <section className="bg-[#FFFFFF] py-20 md:py-32 border-t border-[#303A46]/8">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 reveal-editorial">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2862A4]">
                {t.metallicKicker}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3 leading-[1.05]">
                {t.metallicHeading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#303A46]/80 leading-relaxed mb-5">{t.metallicBody}</p>
              <BorderlessCta
                label={t.metallicCta}
                onClick={() => navigate('/metallic-floors')}
                tone="slate"
              />
            </div>
          </div>

          {/* Open architectural editorial composition (zero boxed borders) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            {metallicSpotlight.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                  ? 'md:col-span-5 md:mt-16'
                  : idx === 2
                  ? 'md:col-span-5'
                  : 'md:col-span-7 md:-mt-10';
              return (
                <article key={item.id} className={`${spanClass} reveal-editorial`}>
                  <button
                    type="button"
                    onClick={() => openLightbox(item)}
                    className="group relative block w-full overflow-hidden bg-[#EDF2F5] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2862A4]"
                  >
                    <img
                      src={item.src}
                      alt={item.title[lang]}
                      className={`w-full ${
                        idx === 0 || idx === 3 ? 'aspect-[4/3]' : 'aspect-[4/5]'
                      } object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]`}
                    />
                    {item.videoSrc && (
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[#FAF8F2]/92 px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#303A46]">
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Watch Reel' : 'Ver Video'}</span>
                      </span>
                    )}
                  </button>
                  <div className="pt-4 flex flex-col gap-1">
                    <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B87950]">
                      {item.sourceNote[lang]}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#303A46]">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm text-[#7B8996] max-w-lg">{item.caption[lang]}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: DECORATIVE FLAKE & INTERACTIVE BEFORE/AFTER (Ice Grey architectural canvas) */}
      <section className="bg-[#EDF2F5] py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 reveal-editorial">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
                {t.flakeKicker}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3 leading-[1.05]">
                {t.flakeHeading}
              </h2>
              <p className="text-base text-[#303A46]/80 leading-relaxed mt-5">{t.flakeBody}</p>

              <div className="mt-8">
                <BorderlessCta
                  label={t.flakeCta}
                  onClick={() => navigate('/flake-floors')}
                  tone="slate"
                />
              </div>

              {/* Close-up genuine flake macro & charcoal poly flake */}
              <div className="mt-12 grid grid-cols-2 gap-5">
                {flakeSpotlight.slice(1, 3).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openLightbox(item)}
                    className="text-left group cursor-pointer"
                  >
                    <img
                      src={item.src}
                      alt={item.title[lang]}
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <p className="text-xs font-semibold text-[#303A46] mt-2">{item.title[lang]}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 reveal-editorial">
              <BeforeAfterSlider
                beforeSrc={garageTransform.beforeSrc}
                afterSrc={garageTransform.afterSrc}
                beforeLabel={garageTransform.beforeLabel[lang]}
                afterLabel={garageTransform.afterLabel[lang]}
                title={garageTransform.title[lang]}
                subtitle={garageTransform.subtitle[lang]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: HORIZONTAL PROCESS & EQUIPMENT SEQUENCE (Soft Champagne canvas) */}
      <section className="horizontal-process-section bg-[#F3EBDD] py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mb-12 reveal-editorial flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
              {t.processKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3 max-w-2xl">
              {t.processHeading}
            </h2>
          </div>
          <BorderlessCta
            label={lang === 'en' ? 'VIEW FULL PORTFOLIO' : 'VER PORTAFOLIO COMPLETO'}
            onClick={() => navigate('/our-work')}
            tone="slate"
          />
        </div>

        <div className="horizontal-process-track flex gap-6 md:gap-8 px-6 md:px-12 w-max">
          {processSequence.map((item) => (
            <div key={item.id} className="w-[260px] sm:w-[320px] md:w-[360px] shrink-0">
              <button
                type="button"
                onClick={() => openLightbox(item)}
                className="group relative block w-full overflow-hidden bg-[#FAF8F2] cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title[lang]}
                  className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {item.videoSrc && (
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#FAF8F2]/92 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase text-[#303A46]">
                    <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Reel' : 'Video'}</span>
                  </span>
                )}
              </button>
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#B87950] mt-3">
                {item.sourceNote[lang]}
              </p>
              <h3 className="font-display text-xl font-bold text-[#303A46] mt-1">
                {item.title[lang]}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE MR. EPOXYYY + SOCIAL INTEGRATION (Warm Ivory, zero cards) */}
      <section className="bg-[#FAF8F2] py-20 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5 reveal-editorial">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2862A4]">
                {t.whyKicker}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3 leading-[1.05]">
                {t.whyHeading}
              </h2>
              <div className="mt-10 pt-8 border-t border-[#303A46]/12">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
                  {t.socialKicker}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#303A46] mt-2">
                  {t.socialHeading}
                </h3>
                <p className="text-sm text-[#7B8996] mt-2 tabular-nums">
                  Instagram {BRAND_INFO.handle} · {BRAND_INFO.instagramStats.posts}{' '}
                  {lang === 'en' ? 'posts' : 'publicaciones'} · ~{BRAND_INFO.instagramStats.followers}{' '}
                  {lang === 'en' ? 'followers' : 'seguidores'}
                </p>
                <p className="text-sm text-[#7B8996] mt-1 tabular-nums">
                  Threads {BRAND_INFO.handle} · {BRAND_INFO.threadsCount}{' '}
                  {lang === 'en' ? 'threads' : 'publicaciones'}
                </p>
                <div className="mt-6 flex flex-wrap gap-8">
                  <BorderlessCta
                    label="INSTAGRAM @mr.epoxyyy"
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="blue"
                  />
                  <BorderlessCta
                    label="THREADS @mr.epoxyyy"
                    href={BRAND_INFO.threadsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tone="slate"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#303A46]/12 border-t border-b border-[#303A46]/12">
              {verifiedPillars.map((pillar) => (
                <div key={pillar.num} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline reveal-editorial">
                  <span className="sm:col-span-2 font-display text-2xl font-extrabold text-[#D3B77C] tabular-nums">
                    {pillar.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#303A46]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#303A46]/75 mt-1.5 leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing architectural quotation invitation */}
          <div className="mt-20 pt-16 border-t border-[#303A46]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8 reveal-editorial">
            <div>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight max-w-2xl">
                {t.quoteHeading}
              </h2>
              <p className="text-base text-[#7B8996] mt-3">{t.quoteSub}</p>
            </div>
            <BorderlessCta
              label={t.quoteCta}
              onClick={() => navigate('/our-work', 'contact')}
              tone="blue"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
