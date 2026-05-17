import { useState, useRef, useEffect } from 'react';

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
  variant?: 'light' | 'dark';
}

export default function FadeImg({ variant = 'light', className = '', onLoad, onError, style, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {!loaded && (
        <div
          aria-hidden
          className={`absolute inset-0 animate-pulse pointer-events-none ${
            variant === 'dark' ? 'bg-white/[0.07]' : 'bg-stone-200/60'
          }`}
        />
      )}
      <img
        ref={imgRef}
        {...rest}
        className={className}
        style={{
          ...style,
          opacity: loaded ? 1 : 0,
          transition: loaded ? 'opacity 0.35s ease' : 'none',
        }}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setLoaded(true);
          onError?.(e);
        }}
      />
    </div>
  );
}
