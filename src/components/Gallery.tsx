import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import ArtworkImage from './ArtworkImage';

export interface GalleryImageItem {
  src: string;
  caption: string;
  title?: string;
}

interface GalleryProps {
  images: GalleryImageItem[];
  columns?: 2 | 3;
}

export default function Gallery({ images, columns = 3 }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const close = useCallback(() => {
    setActiveIndex(null);
    setZoomed(false);
  }, []);

  const showPrev = useCallback(() => {
    setZoomed(false);
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
  }, [images.length]);

  const showNext = useCallback(() => {
    setZoomed(false);
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, close, showPrev, showNext]);

  const gridClass =
    columns === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';

  return (
    <>
      <div className={gridClass}>
        {images.map((item, idx) => (
          <figure key={`${item.src}-${idx}`} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open lightbox view for ${item.caption}`}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#B69A70]/20 bg-[#171717] text-left cursor-pointer"
            >
              <ArtworkImage
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-[#171717]/85 text-[#B69A70] border border-[#B69A70]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Maximize2 className="w-4 h-4" />
              </span>
            </button>
            <figcaption className="mt-2.5 font-serif italic text-sm text-[#F2EEE5]/70">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeIndex !== null && images[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image lightbox"
          className="fixed inset-0 z-[100] bg-[#171717]/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 text-xs tracking-[0.16em] uppercase text-[#B69A70]">
            <span className="tabular-nums">
              {activeIndex + 1} / {images.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="inline-flex items-center justify-center w-10 h-10 border border-[#B69A70]/35 text-[#F2EEE5] hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-10 h-10 border border-[#B69A70]/35 text-[#F2EEE5] hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            {images.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-2 sm:left-4 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#171717]/80 border border-[#B69A70]/35 text-[#F2EEE5] hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="max-w-5xl max-h-[76vh] w-full h-full flex items-center justify-center overflow-auto">
              <img
                src={images[activeIndex].src}
                alt={images[activeIndex].caption}
                referrerPolicy="no-referrer"
                onClick={() => setZoomed((z) => !z)}
                className={`max-h-[74vh] object-contain transition-transform duration-300 cursor-zoom-in ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                }`}
              />
            </div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-2 sm:right-4 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#171717]/80 border border-[#B69A70]/35 text-[#F2EEE5] hover:border-[#B69A70] hover:text-[#B69A70] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="text-center max-w-2xl mx-auto">
            <p className="font-serif italic text-base text-[#F2EEE5]/90">
              {images[activeIndex].caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
