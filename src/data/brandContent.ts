export type Lang = 'en' | 'es';
export type PageRoute = '/' | '/metallic-floors' | '/flake-floors' | '/our-work';

export interface MediaAsset {
  id: string;
  src: string;
  videoSrc?: string;
  category: 'metallic' | 'flake' | 'custom' | 'installation' | 'identity';
  space: 'residential' | 'commercial' | 'process';
  isAuthenticBrandWork: boolean;
  aspectClass: string;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  sourceNote: Record<Lang, string>;
}

export const BRAND_INFO = {
  brandName: 'MR. EPOXYYY',
  ownerName: 'Luis Mendez',
  handle: '@mr.epoxyyy',
  phoneDisplay: '848-467-2203',
  serviceArea: {
    en: 'Serving All of Puerto Rico',
    es: 'Servicio en Toda la Isla de Puerto Rico',
  },
  instagramUrl: 'https://www.instagram.com/mr.epoxyyy/',
  threadsUrl: 'https://www.threads.com/@mr.epoxyyy',
  instagramStats: {
    posts: 23,
    followers: 230,
    following: 219,
  },
  threadsCount: 14,
  tagline: 'Calidad que se nota',
  logoTransparent: '/assets/images/mr-epoxyyy/original-logo/mr-epoxyyy-logo-clean.jpg',
  logoOriginal: '/assets/images/mr-epoxyyy/original-logo/mr-epoxyyy-logo-clean.jpg',
  spanishMotto:
    'Pisos en Epoxy metálicos y en fleco, hechos para durar y resistir y transformar sus espacios, con el color que desee.',
  englishMotto:
    'Metallic and flake epoxy floors, made for durability and resistance, transforming spaces with the colour of your choice.',
};

export const HERO_ASSETS = {
  home: '/src/assets/images/hero_owner_working_smiling_1796558266131.jpg',
  metallic: '/src/assets/images/hero_metallic_marble_gallery_1796557396232.jpg',
  flake: '/src/assets/images/hero_decorative_flake_studio_1796557395420.jpg',
  portfolio: '/src/assets/images/hero_commercial_showroom_epoxy_1796557396010.jpg',
};

export const VERIFIED_MEDIA: MediaAsset[] = [
  {
    id: 'barbershop-hex-metallic',
    src: '/assets/images/mr-epoxyyy/commercial-projects/commercial-barbershop-metallic-hex-lights.jpg',
    videoSrc: '/assets/images/mr-epoxyyy/videos-and-thumbnails/post_4_DX8KASFFDrX_video_0.mp4',
    category: 'metallic',
    space: 'commercial',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[3/4]',
    title: {
      en: 'Commercial Barbershop — Mirror Metallic Floor',
      es: 'Barbería Comercial — Piso Metálico Espejo',
    },
    caption: {
      en: 'Charcoal and silver marbled metallic epoxy reflecting overhead architectural hexagonal lighting across a full commercial salon.',
      es: 'Epoxy metálico marmoleado en carbón y plata reflejando la iluminación hexagonal arquitectónica en un salón comercial completo.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy project reel · Luis Mendez',
      es: 'Proyecto oficial @mr.epoxyyy · Luis Mendez',
    },
  },
  {
    id: 'silver-pearl-residence',
    src: '/assets/images/mr-epoxyyy/metallic-epoxy/metallic-silver-pearl-residence.jpg',
    videoSrc: '/assets/images/mr-epoxyyy/videos-and-thumbnails/post_10_DSanE8lFUYT_video_0.mp4',
    category: 'metallic',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[9/16]',
    title: {
      en: 'Silver & Pearl Veined Metallic Residence',
      es: 'Residencia en Epoxy Metálico Plata y Perla',
    },
    caption: {
      en: 'Seamless hand-poured pearl, titanium grey, and charcoal epoxy finish with liquid glass depth.',
      es: 'Acabado continuo vertido a mano en tonos perla, gris titanio y carbón con profundidad tipo vidrio líquido.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy installation · @mr.epoxyyy',
      es: 'Instalación oficial @mr.epoxyyy · @mr.epoxyyy',
    },
  },
  {
    id: 'kitchen-marble-swirl',
    src: '/assets/images/mr-epoxyyy/metallic-epoxy/metallic-kitchen-marble-swirl.jpg',
    category: 'metallic',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[4/3]',
    title: {
      en: 'Residential Kitchen — Marble-Effect Metallic',
      es: 'Cocina Residencial — Efecto Mármol Metálico',
    },
    caption: {
      en: 'Custom flowing white, silver, and obsidian mineral veins poured directly up to cabinetry and appliances.',
      es: 'Vetas minerales fluidas en blanco, plata y obsidiana aplicadas sin juntas hasta los gabinetes.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy portfolio showcase',
      es: 'Portafolio oficial @mr.epoxyyy',
    },
  },
  {
    id: 'foyer-charcoal-glass',
    src: '/assets/images/mr-epoxyyy/metallic-epoxy/metallic-foyer-charcoal-glass-finish.jpg',
    videoSrc: '/assets/images/mr-epoxyyy/videos-and-thumbnails/post_6_DXJZhTriBHm_video_0.mp4',
    category: 'metallic',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[3/4]',
    title: {
      en: 'One-Day Entryway — Metallic Glass Finish',
      es: 'Entrada en Un Día — Terminado Metálico Brilloso',
    },
    caption: {
      en: 'Completed in a single day over prepared interior concrete using fast dry base and deep charcoal-silver metallic glass finish.',
      es: 'Realizado en tan solo un día sobre concreto preparado con base de secado rápido y terminado metálico tipo vidrio.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy transformation reel',
      es: 'Reel oficial de transformación @mr.epoxyyy',
    },
  },
  {
    id: 'silver-window-reflection',
    src: '/assets/images/mr-epoxyyy/metallic-epoxy/metallic-silver-charcoal-window-light.jpg',
    category: 'metallic',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[9/16]',
    title: {
      en: 'Natural Daylight Mirror Clarity',
      es: 'Claridad de Espejo con Luz Natural',
    },
    caption: {
      en: 'High-gloss surface reflection capturing natural window daylight across custom grey and graphite metallic swirls.',
      es: 'Reflejo de alto brillo que captura la luz natural de las ventanas sobre vetas metálicas en gris y grafito.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy project capture',
      es: 'Captura oficial de proyecto @mr.epoxyyy',
    },
  },
  {
    id: 'garage-flake-puerto-rico',
    src: '/assets/images/mr-epoxyyy/decorative-flake-flooring/flake-garage-finished-puerto-rico.jpg',
    category: 'flake',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[6/5]',
    title: {
      en: 'Puerto Rico Garage — Decorative Flake System',
      es: 'Garaje en Puerto Rico — Piso de Fleco Decorativo',
    },
    caption: {
      en: 'Full residential garage transformation from stained slab to bright multi-tone silver-slate decorative flake.',
      es: 'Transformación residencial completa en Puerto Rico de losa desgastada a piso en fleco decorativo gris plata.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy Before & After project',
      es: 'Proyecto oficial Antes y Después @mr.epoxyyy',
    },
  },
  {
    id: 'flake-macro-granite',
    src: '/assets/images/mr-epoxyyy/decorative-flake-flooring/flake-macro-granite-blend.jpg',
    category: 'flake',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[4/3]',
    title: {
      en: 'Granite-Tone Decorative Flake Detail',
      es: 'Detalle Macro de Hojuelas Decorativas',
    },
    caption: {
      en: 'Close-up architectural texture of multi-sized black, silver, and pearl vinyl flake encapsulated under clear topcoat.',
      es: 'Textura arquitectónica de hojuelas en negro, plata y perla encapsuladas con sellador transparente de alta resistencia.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy surface detail',
      es: 'Detalle de superficie oficial @mr.epoxyyy',
    },
  },
  {
    id: 'flake-charcoal-poly',
    src: '/assets/images/mr-epoxyyy/decorative-flake-flooring/flake-charcoal-slate-poly.jpg',
    videoSrc: '/assets/images/mr-epoxyyy/videos-and-thumbnails/post_5_DXKWZYXkjNT_video_0.mp4',
    category: 'flake',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[3/4]',
    title: {
      en: 'Deep Slate Poly Flake Installation',
      es: 'Instalación Poly Flake en Pizarra Oscura',
    },
    caption: {
      en: 'Dark emerald-slate base broadcast with subtle charcoal and grey decorative flakes for durable residential and utility spaces.',
      es: 'Base oscura con dispersión de hojuelas en carbón y gris para espacios residenciales y áreas de uso diario.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy "Poly flake poly!!" reel',
      es: 'Reel oficial "Poly flake poly!!" @mr.epoxyyy',
    },
  },
  {
    id: 'custom-countertop-pour',
    src: '/assets/images/mr-epoxyyy/custom-colours/custom-metallic-countertop-pour.jpg',
    videoSrc: '/assets/images/mr-epoxyyy/videos-and-thumbnails/post_7_DSh6fw3lQe__video_0.mp4',
    category: 'custom',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[9/16]',
    title: {
      en: 'Custom Metallic Epoxy Countertop Pour',
      es: 'Tope de Cocina en Epoxy Metálico Personalizado',
    },
    caption: {
      en: 'Hand-ribboned charcoal and warm bronze metallic veins poured directly over prepared kitchen countertops.',
      es: 'Vetas en carbón y bronce cálido vertidas a mano sobre topes de cocina preparados con acabado personalizado.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy "Get your countertop done" reel',
      es: 'Reel oficial de topes @mr.epoxyyy',
    },
  },
  {
    id: 'custom-pigment-buckets',
    src: '/assets/images/mr-epoxyyy/custom-colours/custom-metallic-pigment-buckets.jpg',
    videoSrc: '/assets/images/mr-epoxyyy/videos-and-thumbnails/post_12_DSWggC7FRpw_video_0.mp4',
    category: 'custom',
    space: 'process',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[3/4]',
    title: {
      en: 'Custom Colour Pigment Mixing',
      es: 'Preparación de Pigmentos y Colores a Medida',
    },
    caption: {
      en: 'Individual batches mixed on site to achieve the exact colour palette and contrast chosen by the client.',
      es: 'Lotes mezclados directamente en obra para lograr la paleta exacta y el contraste elegido por el cliente.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy site prep capture',
      es: 'Preparación en obra oficial @mr.epoxyyy',
    },
  },
  {
    id: 'luis-mendez-marble-portrait',
    src: '/assets/images/mr-epoxyyy/luis-mendez-photography/luis-mendez-on-marble-metallic-floor.jpg',
    category: 'metallic',
    space: 'residential',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[4/5]',
    title: {
      en: 'Luis Mendez on Completed Marble Metallic Floor',
      es: 'Luis Mendez sobre Piso Metálico Terminado',
    },
    caption: {
      en: 'Founder Luis Mendez seated on a newly finished monochrome silver and obsidian metallic epoxy room.',
      es: 'El fundador Luis Mendez sentado sobre un piso recién terminado en epoxy metálico plata y obsidiana.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy portrait · Luis Mendez',
      es: 'Retrato oficial @mr.epoxyyy · Luis Mendez',
    },
  },
  {
    id: 'install-planetary-grinder',
    src: '/assets/images/mr-epoxyyy/installation-photography/install-planetary-grinder-pr.jpg',
    videoSrc: '/assets/images/mr-epoxyyy/videos-and-thumbnails/post_3_DcY3I0llKTq_video_0.mp4',
    category: 'installation',
    space: 'process',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[3/4]',
    title: {
      en: 'Planetary Concrete Grinder — Puerto Rico',
      es: 'Pulidora Planetaria de Concreto — Puerto Rico',
    },
    caption: {
      en: 'Professional mechanical concrete preparation equipment and resin materials deployed across Puerto Rico.',
      es: 'Maquinaria profesional de preparación mecánica de concreto y materiales epóxicos en Puerto Rico.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy Puerto Rico equipment post',
      es: 'Publicación oficial de equipo en PR @mr.epoxyyy',
    },
  },
  {
    id: 'install-commercial-grinding',
    src: '/assets/images/mr-epoxyyy/installation-photography/install-commercial-grinding-luis.jpg',
    category: 'installation',
    space: 'commercial',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[3/4]',
    title: {
      en: 'Commercial Slab Preparation by Luis Mendez',
      es: 'Preparación de Losa Comercial por Luis Mendez',
    },
    caption: {
      en: 'Mechanical concrete grinding in a commercial interior before primer and metallic resin application.',
      es: 'Pulido mecánico de concreto en local comercial previo a la aplicación de primer y resina metálica.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy installation reel',
      es: 'Reel oficial de instalación @mr.epoxyyy',
    },
  },
  {
    id: 'install-green-grinder',
    src: '/assets/images/mr-epoxyyy/installation-photography/install-concrete-grinder-green.jpg',
    category: 'installation',
    space: 'process',
    isAuthenticBrandWork: true,
    aspectClass: 'aspect-[3/4]',
    title: {
      en: 'Surface Diamond Profiling',
      es: 'Perfilado Mecánico con Diamante',
    },
    caption: {
      en: 'Opening concrete pores cleanly so epoxy base coats bond permanently to cement, tile, or wood substrates.',
      es: 'Preparación de la superficie para lograr adherencia duradera sobre cemento, losa o madera.',
    },
    sourceNote: {
      en: 'Official @mr.epoxyyy installation carousel',
      es: 'Carrusel oficial de instalación @mr.epoxyyy',
    },
  },
];

export const TRANSFORMATIONS = [
  {
    id: 'garage-flake-pr',
    title: {
      en: 'Residential Garage Transformation · Puerto Rico',
      es: 'Transformación de Garaje Residencial · Puerto Rico',
    },
    subtitle: {
      en: 'Worn raw concrete converted into a seamless silver-slate decorative flake floor',
      es: 'Concreto desgastado convertido en un piso continuo en fleco decorativo gris plata',
    },
    beforeSrc: '/assets/images/mr-epoxyyy/floor-transformations/transformation-garage-before.jpg',
    afterSrc: '/assets/images/mr-epoxyyy/floor-transformations/transformation-garage-after.jpg',
    beforeLabel: { en: 'BEFORE', es: 'ANTES' },
    afterLabel: { en: 'AFTER', es: 'DESPUÉS' },
  },
  {
    id: 'foyer-metallic-one-day',
    title: {
      en: 'One-Day Interior Foyer · Metallic Glass Finish',
      es: 'Entrada Interior en Un Día · Terminado Metálico',
    },
    subtitle: {
      en: 'Prepared subfloor transformed in one day with charcoal and pearl metallic epoxy',
      es: 'Piso preparado transformado en un solo día con epoxy metálico carbón y perla',
    },
    beforeSrc: '/assets/images/mr-epoxyyy/floor-transformations/transformation-foyer-before.jpg',
    afterSrc: '/assets/images/mr-epoxyyy/floor-transformations/transformation-foyer-after.jpg',
    beforeLabel: { en: 'BEFORE', es: 'ANTES' },
    afterLabel: { en: 'AFTER', es: 'DESPUÉS' },
  },
];

export const SEO_META: Record<PageRoute, Record<Lang, { title: string; description: string }>> = {
  '/': {
    en: {
      title: 'MR. EPOXYYY — Metallic & Decorative Flake Epoxy Flooring | Luis Mendez',
      description:
        'Bespoke metallic epoxy and decorative flake flooring by Luis Mendez (@mr.epoxyyy) in Puerto Rico. Durable residential and commercial floor transformations.',
    },
    es: {
      title: 'MR. EPOXYYY — Pisos Epóxicos Metálicos y de Hojuelas | Luis Mendez',
      description:
        'Pisos en epoxy metálicos y en fleco por Luis Mendez (@mr.epoxyyy) en Puerto Rico. Durabilidad, resistencia y colores personalizados.',
    },
  },
  '/metallic-floors': {
    en: {
      title: 'Metallic Epoxy Flooring | MR. EPOXYYY — Luis Mendez',
      description:
        'Custom metallic epoxy floors in gloss or matte finishes over concrete, tile, or wood. Explore authentic MR. EPOXYYY installations across Puerto Rico.',
    },
    es: {
      title: 'Pisos Epóxicos Metálicos | MR. EPOXYYY — Luis Mendez',
      description:
        'Pisos epóxicos metálicos con acabado brilloso o mate sobre cemento, losa o madera. Vea instalaciones reales de MR. EPOXYYY en Puerto Rico.',
    },
  },
  '/flake-floors': {
    en: {
      title: 'Decorative Flake & Custom Epoxy Floors | MR. EPOXYYY',
      description:
        'Decorative poly-flake epoxy flooring and custom colour blends for garages, homes, and commercial spaces in Puerto Rico. Free estimates.',
    },
    es: {
      title: 'Pisos de Hojuelas Decorativas y Colores Personalizados | MR. EPOXYYY',
      description:
        'Pisos en fleco decorativo y combinaciones personalizadas para garajes, residencias y comercios en Puerto Rico. Estimados gratis.',
    },
  },
  '/our-work': {
    en: {
      title: 'Our Work, About Luis Mendez & Project Enquiry | MR. EPOXYYY',
      description:
        'Browse verified @mr.epoxyyy installations, connect on Instagram and Threads, or request a free no-obligation epoxy floor estimate in Puerto Rico.',
    },
    es: {
      title: 'Nuestro Trabajo, Luis Mendez y Cotizaciones | MR. EPOXYYY',
      description:
        'Explore proyectos reales de @mr.epoxyyy, síganos en Instagram y Threads, o solicite su estimado gratis en Puerto Rico.',
    },
  },
};
