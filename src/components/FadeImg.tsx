import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** 'light' for light-bg pages (default), 'dark' for dark sections */
  variant?: 'light' | 'dark';
}

export default function FadeImg({ variant = 'light', className = '', onLoad, style, ...rest }: Props) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    setLoaded(true);
    onLoad?.(e);
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {!loaded && (
        <div
          aria-hidden
          className={`absolute inset-0 animate-pulse ${
            variant === 'dark' ? 'bg-white/[0.07]' : 'bg-stone-200/60'
          }`}
        />
      )}
      <motion.div
        style={{ width: '100%', height: '100%' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <img
          ref={imgRef}
          {...rest}
          className={className}
          style={style}
          onLoad={handleLoad}
        />
      </motion.div>
    </div>
  );
}
