import { useCallback, useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

type ZoomableProductImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
};

export default function ZoomableProductImage({
  src,
  alt,
  className = '',
  imgClassName = '',
}: ZoomableProductImageProps) {
  const [open, setOpen] = useState(false);

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    },
    [],
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener('keydown', onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open, onKeyDown]);

  return (
    <>
      <div className={`relative ${className}`}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#85e0e0] focus-visible:ring-offset-2 rounded-2xl"
          aria-label={`Enlarge: ${alt}`}
        >
          <img src={src} alt={alt} className={`w-full cursor-zoom-in ${imgClassName}`} />
          <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-stone-600 shadow-sm backdrop-blur-sm opacity-0 transition-opacity group-hover:opacity-100 md:opacity-90">
            <ZoomIn className="h-3.5 w-3.5 text-[#5ecfcf]" strokeWidth={2} />
            Enlarge
          </span>
        </button>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Product image enlarged"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 z-[101] flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
          <img
            src={src}
            alt={alt}
            className="max-h-[min(92vh,1400px)] max-w-full object-contain select-none"
            onClick={(e) => e.stopPropagation()}
            draggable={false}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-[12px] text-white/55">
            Click outside or press Esc to close
          </p>
        </div>
      ) : null}
    </>
  );
}
