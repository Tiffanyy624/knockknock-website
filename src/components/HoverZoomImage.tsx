import { useRef, useState } from 'react';

type HoverZoomImageProps = {
  src: string;
  alt: string;
  /** Background zoom level while hovering (e.g. 2.5 → 250%) */
  zoom?: number;
  /** `square` = POP-style PDP stage; default tall frame */
  frame?: 'portrait' | 'square';
  className?: string;
};

/**
 * Pop Mart–style hover: move the mouse on the image to pan the magnified view.
 * Idle state uses a crisp &lt;img&gt; with object-contain; hover swaps to a zoomed background layer.
 */
export default function HoverZoomImage({
  src,
  alt,
  zoom = 2.5,
  frame = 'portrait',
  className = '',
}: HoverZoomImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
    setPos({ x, y });
  };

  const pct = zoom * 100;

  /** Square PDP tiles sit on a parent surface — stay transparent so the stage reads as one field. */
  const frameCls =
    frame === 'square' ? 'aspect-square bg-transparent' : 'aspect-[3/4] bg-stone-100';

  const pad = frame === 'square' ? 'p-4 md:p-8' : 'p-1.5';
  const padMargin = frame === 'square' ? 'm-4 md:m-8' : 'm-1.5';

  return (
    <div
      ref={wrapRef}
      className={`relative w-full overflow-hidden rounded-xl cursor-crosshair ${frameCls} ${className}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPos({ x: 50, y: 50 });
      }}
      onMouseMove={onMove}
    >
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-contain ${pad} transition-opacity duration-150 ${
          hover ? 'opacity-0' : 'opacity-100'
        }`}
        draggable={false}
      />
      <div
        aria-hidden
        className={`absolute inset-0 ${padMargin} bg-no-repeat transition-opacity duration-150 ${
          hover ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: `${pct}%`,
          backgroundPosition: `${pos.x}% ${pos.y}%`,
        }}
      />
    </div>
  );
}
