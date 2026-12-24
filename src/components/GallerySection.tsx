import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../config/clinic';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0E7490] mb-2.5 sm:mb-3">
              Galeria ilustrativa
            </p>
            <h2 className="font-display font-bold text-[#0B1F3A] text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.15] tracking-[-0.02em]">
              Um ambiente pensado para o cuidado e o movimento.
            </h2>
          </div>
          <p className="text-[13.5px] leading-[1.6] text-[#486581] max-w-sm">
            As fotografias exibidas abaixo são ilustrativas e representam o universo da
            fisioterapia e da reabilitação, não retratando as instalações reais da Fisioclinica.
          </p>
        </div>

        {/* Mosaico assimétrico responsivo (2 colunas balanceadas no mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-5 md:auto-rows-[210px] lg:auto-rows-[240px]">
          {GALLERY_ITEMS.map((item, index) => {
            const mobileSpan =
              index === 0 || index === GALLERY_ITEMS.length - 1
                ? 'col-span-2'
                : 'col-span-1';
            const mobileAspect =
              index === 0 || index === GALLERY_ITEMS.length - 1
                ? 'aspect-[4/3]'
                : 'aspect-square';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ampliar imagem ilustrativa: ${item.title}`}
                className={`media-frame group relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#EBF3F7] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] focus-visible:ring-offset-2 ${mobileSpan} ${mobileAspect} ${item.span} md:aspect-auto md:h-full`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071629]/80 via-[#071629]/15 to-transparent opacity-90 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-200" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 flex items-end justify-between gap-2 sm:gap-3 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-200">
                  <div className="min-w-0">
                    <p className="font-display text-[13px] sm:text-[15px] font-semibold text-white truncate">
                      {item.title}
                    </p>
                    <p className="hidden sm:block text-[12px] text-white/85 mt-0.5 line-clamp-1">
                      Imagem ilustrativa
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm text-white items-center justify-center shrink-0">
                    <Expand className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização de imagem: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071629]/90 backdrop-blur-sm p-3 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden bg-white shadow-2xl max-h-[92dvh] flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative bg-[#0B1F3A] aspect-[4/3] max-h-[65dvh] w-full flex items-center justify-center">
              <SafeImage
                src={activeItem.src}
                alt={activeItem.alt}
                loading="eager"
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Fechar visualização"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 rounded-full bg-[#071629]/75 text-white hover:bg-[#071629] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <X className="w-5 h-5" strokeWidth={1.9} />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                }
                aria-label="Imagem anterior"
                className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#071629]/70 text-white hover:bg-[#071629] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)}
                aria-label="Próxima imagem"
                className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#071629]/70 text-white hover:bg-[#071629] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 bg-white">
              <div>
                <h3 className="font-display text-[16px] sm:text-[17px] font-semibold text-[#0B1F3A]">
                  {activeItem.title}
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-[#334E68] mt-0.5">{activeItem.caption}</p>
              </div>
              <p className="text-[12px] text-[#627D98] whitespace-nowrap shrink-0 tabular-nums">
                Imagem ilustrativa · {activeIndex + 1} / {GALLERY_ITEMS.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
