import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play } from 'lucide-react';
import { BRAND_INFO, HERO_ASSETS, VERIFIED_MEDIA, type MediaAsset } from '../data/brandContent';
import { useApp } from '../context/AppContext';
import { BorderlessCta } from '../components/BorderlessCta';
import { EnquiryForm } from '../components/EnquiryForm';

gsap.registerPlugin(ScrollTrigger);

type PortfolioFilter = 'all' | 'metallic' | 'flake' | 'custom' | 'installation';

export const OurWorkContactPage: React.FC = () => {
  const { lang, openLightbox } = useApp();
  const [filter, setFilter] = useState<PortfolioFilter>('all');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.work-hero-item', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const filteredMedia: MediaAsset[] =
    filter === 'all' ? VERIFIED_MEDIA : VERIFIED_MEDIA.filter((m) => m.category === filter);

  const filters: { id: PortfolioFilter; label: string }[] =
    lang === 'en'
      ? [
          { id: 'all', label: 'All Projects' },
          { id: 'metallic', label: 'Metallic Epoxy' },
          { id: 'flake', label: 'Decorative Flake' },
          { id: 'custom', label: 'Custom Colours & Tops' },
          { id: 'installation', label: 'Installation Process' },
        ]
      : [
          { id: 'all', label: 'Todos' },
          { id: 'metallic', label: 'Epoxy Metálico' },
          { id: 'flake', label: 'Pisos en Fleco' },
          { id: 'custom', label: 'Colores y Topes' },
          { id: 'installation', label: 'Proceso en Obra' },
        ];

  const copy =
    lang === 'en'
      ? {
          kicker: 'PORTFOLIO · ABOUT · PROJECT ENQUIRIES',
          title: 'Verified MR. EPOXYYY craftsmanship across Puerto Rico.',
          sub: 'Browse authentic metallic, poly-flake, and installation captures by Luis Mendez (@mr.epoxyyy), or request a free no-obligation estimate for your space.',
          aboutKicker: 'ABOUT LUIS MENDEZ & @mr.epoxyyy',
          aboutHeading: 'Direct craftsmanship without intermediaries.',
          aboutBody:
            'Luis Mendez operates MR. EPOXYYY across Puerto Rico, specializing in custom metallic epoxy floors (gloss or matte), decorative poly-flake coatings, and seamless countertops applied over concrete, existing tile, or wood. Every photograph and video in this portfolio comes directly from verified @mr.epoxyyy channels.',
          flyersTitle: 'Official Puerto Rico Brand Flyers',
          enquiryKicker: 'FREE ESTIMATE REQUEST',
          enquiryHeading: 'Tell us about your floor.',
          enquirySub:
            'Share your space dimensions, substrate, and colour direction. No-obligation estimates available across Puerto Rico.',
        }
      : {
          kicker: 'PORTAFOLIO · NOSOTROS · COTIZACIONES',
          title: 'Trabajo real de MR. EPOXYYY en todo Puerto Rico.',
          sub: 'Explore proyectos auténticos metálicos, en fleco y de preparación por Luis Mendez (@mr.epoxyyy), o solicite su estimado gratis sin compromiso.',
          aboutKicker: 'SOBRE LUIS MENDEZ Y @mr.epoxyyy',
          aboutHeading: 'Oficio directo con atención personalizada.',
          aboutBody:
            'Luis Mendez dirige MR. EPOXYYY en Puerto Rico, especializándose en pisos epóxicos metálicos (brilloso o mate), pisos en fleco decorativo y topes en resina sobre cemento, losa o madera. Cada fotografía y video de este portafolio proviene directamente de los canales oficiales @mr.epoxyyy.',
          flyersTitle: 'Material Oficial de Marca en Puerto Rico',
          enquiryKicker: 'ESTIMADO GRATIS SIN COMPROMISO',
          enquiryHeading: 'Cuéntenos sobre su proyecto.',
          enquirySub:
            'Comparta las medidas aproximadas, superficie actual y el color que desea para su espacio en Puerto Rico.',
        };

  return (
    <div ref={rootRef}>
      {/* HERO — Zero tint showroom atmosphere */}
      <section className="relative w-full min-h-[78vh] overflow-hidden flex items-start">
        <img
          src={HERO_ASSETS.portfolio}
          alt="Sunlit luxury architectural commercial space with champagne gold metallic epoxy floor"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-36 sm:pt-40 lg:pt-44 pb-16">
          <div className="max-w-2xl">
            <p className="work-hero-item text-xs font-extrabold tracking-[0.18em] uppercase text-[#C81922] [text-shadow:0_1px_12px_rgba(250,248,242,0.96)]">
              {copy.kicker}
            </p>
            <h1 className="work-hero-item font-display font-extrabold text-[clamp(2.4rem,4.8vw,4.1rem)] leading-[0.98] tracking-[-0.02em] text-[#14181F] mt-3 [text-shadow:0_2px_22px_rgba(250,248,242,0.96)]">
              {copy.title}
            </h1>
            <p className="work-hero-item mt-5 text-base md:text-lg font-medium text-[#14181F] leading-relaxed max-w-xl [text-shadow:0_1px_16px_rgba(250,248,242,0.96)]">
              {copy.sub}
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PORTFOLIO GALLERY */}
      <section className="bg-[#FFFFFF] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-center gap-6 pb-8 mb-12 border-b border-[#303A46]/12">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`relative py-2 text-xs font-bold tracking-[0.12em] uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  filter === f.id ? 'text-[#C81922]' : 'text-[#7B8996] hover:text-[#14181F]'
                }`}
              >
                {f.label}
                {filter === f.id && (
                  <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#C81922]" />
                )}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {filteredMedia.map((item, idx) => (
              <article
                key={item.id}
                className={idx % 5 === 0 ? 'md:col-span-6' : 'md:col-span-3'}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(item)}
                  className="group relative block w-full overflow-hidden bg-[#EDF2F5] cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.title[lang]}
                    className={`w-full ${
                      idx % 5 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'
                    } object-cover transition-transform duration-500 group-hover:scale-[1.025]`}
                  />
                  {item.videoSrc && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#FAF8F2]/92 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase text-[#303A46]">
                      <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Video Reel' : 'Video'}</span>
                    </span>
                  )}
                </button>
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#B87950] mt-3">
                  {item.sourceNote[lang]}
                </p>
                <h2 className="font-display text-lg md:text-xl font-bold text-[#303A46] mt-1">
                  {item.title[lang]}
                </h2>
                <p className="text-xs md:text-sm text-[#7B8996] mt-1">{item.caption[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT LUIS MENDEZ & VERIFIED BRAND IDENTITY */}
      <section id="about-luis" className="bg-[#EDF2F5] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
              {copy.aboutKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3">
              {copy.aboutHeading}
            </h2>
            <p className="text-base text-[#303A46]/85 leading-relaxed mt-5">{copy.aboutBody}</p>

            <div className="mt-8 pt-6 border-t border-[#303A46]/12 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
                  {lang === 'en' ? 'SERVICE REGION' : 'ÁREA DE SERVICIO'}
                </p>
                <p className="font-semibold text-[#303A46] mt-1">{BRAND_INFO.serviceArea[lang]}</p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
                  {lang === 'en' ? 'DIRECT LINE' : 'TELÉFONO DIRECTO'}
                </p>
                <p className="font-semibold text-[#303A46] mt-1 tabular-nums">
                  {BRAND_INFO.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-8">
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

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996] mb-4">
              {copy.flyersTitle}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <img
                src="/assets/images/mr-epoxyyy/original-brand-identity/flyer-puerto-rico-flake-transformation.jpg"
                alt="MR. EPOXYYY Puerto Rico Free Estimate and Before/After Garage Flake Flyer"
                className="w-full aspect-[3/4] object-cover"
              />
              <img
                src="/assets/images/mr-epoxyyy/original-brand-identity/flyer-puerto-rico-metallic-flake.jpg"
                alt="MR. EPOXYYY Puerto Rico Metallic and Flake Epoxy Flooring Flyer"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT ENQUIRY FORM */}
      <section id="contact" className="bg-[#FAF8F2] py-20 md:py-32 border-t border-[#303A46]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#2862A4]">
              {copy.enquiryKicker}
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#303A46] tracking-tight mt-3">
              {copy.enquiryHeading}
            </h2>
            <p className="text-base text-[#303A46]/80 leading-relaxed mt-4">{copy.enquirySub}</p>

            <div className="mt-10 pt-8 border-t border-[#303A46]/12 space-y-3 text-sm text-[#303A46]">
              <p className="font-semibold">{BRAND_INFO.brandName} — {BRAND_INFO.ownerName}</p>
              <p className="text-[#7B8996]">{BRAND_INFO.serviceArea[lang]}</p>
              <p className="tabular-nums font-medium">{BRAND_INFO.phoneDisplay}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
};
