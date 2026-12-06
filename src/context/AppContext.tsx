import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { type Lang, type MediaAsset, type PageRoute, SEO_META } from '../data/brandContent';

interface AppContextValue {
  route: PageRoute;
  lang: Lang;
  setLang: (lang: Lang) => void;
  navigate: (to: PageRoute, hash?: string) => void;
  lightboxItem: MediaAsset | null;
  openLightbox: (item: MediaAsset) => void;
  closeLightbox: () => void;
}

const VALID_ROUTES = new Set<PageRoute>(['/', '/metallic-floors', '/flake-floors', '/our-work']);

function parseRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(clean as PageRoute) ? (clean as PageRoute) : '/';
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<PageRoute>(() => parseRoute(window.location.pathname));
  const [lang, setLang] = useState<Lang>('en');
  const [lightboxItem, setLightboxItem] = useState<MediaAsset | null>(null);

  const navigate = useCallback((to: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${to}#${hash}` : to;
    if (window.location.pathname !== to || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(to);

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const meta = SEO_META[route][lang];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [route, lang]);

  const openLightbox = useCallback((item: MediaAsset) => setLightboxItem(item), []);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  return (
    <AppContext.Provider
      value={{
        route,
        lang,
        setLang,
        navigate,
        lightboxItem,
        openLightbox,
        closeLightbox,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
