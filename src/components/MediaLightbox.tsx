import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MediaLightbox: React.FC = () => {
  const { lightboxItem, closeLightbox, lang } = useApp();

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, closeLightbox]);

  if (!lightboxItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lightboxItem.title[lang]}
      className="fixed inset-0 z-50 bg-[#303A46]/95 flex flex-col justify-between p-5 md:p-10"
      onClick={closeLightbox}
    >
      <div className="flex items-center justify-between text-[#FAF8F2]">
        <div className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D3B77C]">
          {lightboxItem.sourceNote[lang]}
        </div>
        <button
          type="button"
          onClick={closeLightbox}
          aria-label={lang === 'en' ? 'Close viewer' : 'Cerrar vista'}
          className="p-2 text-[#FAF8F2] hover:text-[#D3B77C] cursor-pointer transition-colors"
        >
          <X className="w-7 h-7" />
        </button>
      </div>

      <div
        className="flex-1 flex items-center justify-center my-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {lightboxItem.videoSrc ? (
          <video
            src={lightboxItem.videoSrc}
            poster={lightboxItem.src}
            controls
            autoPlay
            playsInline
            className="max-h-[74vh] max-w-full object-contain bg-black"
          />
        ) : (
          <img
            src={lightboxItem.src}
            alt={lightboxItem.title[lang]}
            referrerPolicy="no-referrer"
            className="max-h-[74vh] max-w-full object-contain"
          />
        )}
      </div>

      <div className="max-w-3xl text-[#FAF8F2]" onClick={(e) => e.stopPropagation()}>
        <h3 className="font-display text-2xl md:text-3xl font-extrabold">
          {lightboxItem.title[lang]}
        </h3>
        <p className="text-sm md:text-base text-[#B7C1CA] mt-1">{lightboxItem.caption[lang]}</p>
      </div>
    </div>
  );
};
