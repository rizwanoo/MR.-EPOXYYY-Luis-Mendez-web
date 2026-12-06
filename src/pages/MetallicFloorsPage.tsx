import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { HERO_ASSETS, VERIFIED_MEDIA } from '../data/brandContent';
import { useApp } from '../context/AppContext';
import { BorderlessCta } from '../components/BorderlessCta';

gsap.registerPlugin(ScrollTrigger);

export const MetallicFloorsPage: React.FC = () => {
  const { lang, navigate, openLightbox } = useApp();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.metallic-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
      gsap.utils.toArray<HTMLElement>('.metallic-reveal').forEach((el) => {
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

  const metallicProjects = VERIFIED_MEDIA.filter((m) => m.category === 'metallic');
  const pigmentAndCountertops = VERIFIED_MEDIA.filter((m) => m.category === 'custom');

  const copy =
    lang === 'en'
      ? {
          kicker: 'METALLIC EPOXY FLOORING · @mr.epoxyyy',
          title: 'Sculpted liquid pigment, marble depth, and mirror reflection.',
          sub: 'Hand-poured metallic epoxy floors crafted by Luis Mendez for residential living areas, kitchens, entryways, and commercial interiors across Puerto Rico.',
          cta: 'REQUEST A METALLIC ESTIMATE',
          overviewKicker: 'FINISH VERSATILITY',
          overviewHeading: 'High-gloss glass reflection or contemporary matte—over concrete, tile, or wood.',
          overviewBody:
            'As Luis Mendez shares on @mr.epoxyyy, metallic epoxy can be installed directly over prepared cement, wood, or existing ceramic tile ("losa"), finished in either mirror-like high gloss or understated matte according to your interior vision.',
          galleryKicker: 'AUTHENTIC @mr.epoxyyy INSTALLATIONS',
          galleryHeading: 'Real metallic projects completed by Luis Mendez.',
          pigmentsKicker: 'CUSTOM COLOURS & EPOXY COUNTERTOPS',
          pigmentsHeading: 'Bespoke colour swirls extended to counters and surfaces.',
          pigmentsBody:
            'Pigments are mixed individually on site to achieve the exact contrast, veining, and tone you choose—both across continuous floors and custom kitchen countertops.',
          appsKicker: 'RESIDENTIAL & COMMERCIAL APPLICATIONS',
          appsHeading: 'Engineered for homes, salons, and modern retail spaces.',
          resTitle: 'Residential Spaces',
          resDesc:
            'Living rooms, kitchens, bedrooms, and entryways finished with seamless marble-inspired swirls and effortless daily cleaning.',
          comTitle: 'Commercial Spaces',
          comDesc:
            'Verified commercial work including high-impact barbershops and customer-facing spaces where architectural reflections elevate the entire room.',
        }
      : {
          kicker: 'PISOS EPÓXICOS METÁLICOS · @mr.epoxyyy',
          title: 'Pigmento líquido esculpido, efecto mármol y reflejo espejo.',
          sub: 'Pisos en epoxy metálico vertidos a mano por Luis Mendez para salas, cocinas, entradas e interiores comerciales en todo Puerto Rico.',
          cta: 'SOLICITAR ESTIMADO METÁLICO',
          overviewKicker: 'VERSATILIDAD DE ACABADO',
          overviewHeading: 'Terminado brilloso tipo espejo o mate contemporáneo sobre cemento, losa o madera.',
          overviewBody:
            'Tal como explica Luis Mendez en @mr.epoxyyy, el epoxy metálico se aplica sobre cemento, madera o encima de losa existente, con opción de terminado brilloso o mate según la preferencia de cada espacio.',
          galleryKicker: 'INSTALACIONES AUTÉNTICAS @mr.epoxyyy',
          galleryHeading: 'Proyectos metálicos reales realizados por Luis Mendez.',
          pigmentsKicker: 'COLORES PERSONALIZADOS Y TOPES',
          pigmentsHeading: 'Vetas a su medida en pisos y topes de cocina.',
          pigmentsBody:
            'Cada lote de pigmento se prepara en obra para lograr el contraste exacto y el color que desee el cliente, tanto en pisos continuos como en topes epóxicos.',
          appsKicker: 'APLICACIONES RESIDENCIALES Y COMERCIALES',
          appsHeading: 'Diseñados para residencias, barberías y comercios modernos.',
          resTitle: 'Proyectos Residenciales',
          resDesc:
            'Salas, cocinas, dormitorios y recibidores con vetas marmoleadas sin juntas y mantenimiento sumamente sencillo.',
          comTitle: 'Proyectos Comerciales',
          comDesc:
            'Instalaciones comerciales verificadas como barberías y locales de atención al cliente donde los reflejos transforman todo el ambiente.',
        };

  return (
    <div ref={rootRef}>
      {/* HERO — Zero tint, natural daylight architectural gallery */}
      <section className="relative w-full min-h-[84vh] overflow-hidden flex items-start">
        <img
          src={HERO_ASSETS.metallic}
          alt="Architectural gallery interior featuring charcoal, silver, and copper metallic epoxy floor"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-36 sm:pt-40 lg:pt-44 pb-16">
          <div className="max-w-2xl">
            <p className="metallic-hero-item text-xs font-extrabold tracking-[0.18em] uppercase text-[#C81922] [text-shadow:0_1px_12px_rgba(250,248,242,0.96)]">
              {copy.kicker}
            </p>
            <h1 className="metallic-hero-item font-display font-extrabold text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.98] tracking-[-0.02em] text-[#14181F] mt-3 [text-shadow:0_2px_22px_rgba(250,248,242,0.96)]">
              {copy.title}
            </h1>
            <p className="metallic-hero-item mt-5 text-base md:text-lg font-medium text-[#14181F] leading-relaxed max-w-xl [text-shadow:0_1px_16px_rgba(250,248,242,0.96)]">
              {copy.sub}
            </p>
            <div className="metallic-hero-item mt-9">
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

      {/* OVERVIEW SPLIT */}
      <section id="metallic-overview" className="bg-[#FAF8F2] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 metallic-reveal">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
              {copy.overviewKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3 leading-[1.06]">
              {copy.overviewHeading}
            </h2>
            <p className="mt-6 text-base text-[#303A46]/80 leading-relaxed">{copy.overviewBody}</p>
          </div>
          <div className="lg:col-span-6 metallic-reveal">
            <img
              src="/assets/images/mr-epoxyyy/metallic-epoxy/metallic-silver-charcoal-window-light.jpg"
              alt="Natural window light reflected on hand-poured silver and charcoal metallic epoxy floor"
              className="w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </section>

      {/* AUTHENTIC METALLIC GALLERY */}
      <section id="metallic-gallery" className="bg-[#FFFFFF] py-20 md:py-28 border-t border-[#303A46]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-14 metallic-reveal">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2862A4]">
              {copy.galleryKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3">
              {copy.galleryHeading}
            </h2>
          </div>

          <div className="space-y-16">
            {metallicProjects.map((item, idx) => (
              <div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center metallic-reveal pb-14 border-b border-[#303A46]/10 last:border-none last:pb-0"
              >
                <div className={idx % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-7 lg:order-2'}>
                  <button
                    type="button"
                    onClick={() => openLightbox(item)}
                    className="group relative block w-full overflow-hidden bg-[#EDF2F5] cursor-pointer"
                  >
                    <img
                      src={item.src}
                      alt={item.title[lang]}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    {item.videoSrc && (
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[#FAF8F2]/92 px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#303A46]">
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Watch Project Reel' : 'Ver Video del Proyecto'}</span>
                      </span>
                    )}
                  </button>
                </div>
                <div className={idx % 2 === 0 ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'}>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B87950]">
                    {item.sourceNote[lang]}
                  </p>
                  <h3 className="font-display text-2xl md:text-4xl font-extrabold text-[#303A46] mt-3">
                    {item.title[lang]}
                  </h3>
                  <p className="text-base text-[#303A46]/80 leading-relaxed mt-4">
                    {item.caption[lang]}
                  </p>
                  <div className="mt-6">
                    <BorderlessCta
                      label={lang === 'en' ? 'INSPECT FULL MEDIA' : 'AMPLIAR PROYECTO'}
                      onClick={() => openLightbox(item)}
                      tone="slate"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM PIGMENTS & COUNTERTOPS */}
      <section id="metallic-pigments" className="bg-[#EDF2F5] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-12 metallic-reveal">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
                {copy.pigmentsKicker}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3">
                {copy.pigmentsHeading}
              </h2>
            </div>
            <p className="lg:col-span-5 text-base text-[#303A46]/80 leading-relaxed">
              {copy.pigmentsBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 metallic-reveal">
            {pigmentAndCountertops.map((item) => (
              <article key={item.id}>
                <button
                  type="button"
                  onClick={() => openLightbox(item)}
                  className="group relative block w-full overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title[lang]}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <h3 className="font-display text-2xl font-bold text-[#303A46] mt-4">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-[#7B8996] mt-1">{item.caption[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESIDENTIAL & COMMERCIAL APPLICATIONS */}
      <section id="metallic-applications" className="bg-[#F3EBDD] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-2xl mb-14 metallic-reveal">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2862A4]">
              {copy.appsKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3">
              {copy.appsHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#303A46]/15 pt-10 metallic-reveal">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#303A46]">
                {copy.resTitle}
              </h3>
              <p className="text-base text-[#303A46]/80 leading-relaxed mt-3">{copy.resDesc}</p>
            </div>
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold text-[#303A46]">
                {copy.comTitle}
              </h3>
              <p className="text-base text-[#303A46]/80 leading-relaxed mt-3">{copy.comDesc}</p>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-[#303A46]/15 flex flex-wrap items-center justify-between gap-6">
            <BorderlessCta
              label={copy.cta}
              onClick={() => navigate('/our-work', 'contact')}
              tone="blue"
            />
            <BorderlessCta
              label={lang === 'en' ? 'EXPLORE FLAKE FLOORS' : 'VER PISOS DE HOJUELAS'}
              onClick={() => navigate('/flake-floors')}
              tone="slate"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
