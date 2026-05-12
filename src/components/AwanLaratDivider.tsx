interface AwanLaratDividerProps {
  variant?: 'light' | 'dark';
  opacity?: number;
  className?: string;
}

export default function AwanLaratDivider({
  variant = 'light',
  opacity = 0.35,
  className = '',
}: AwanLaratDividerProps) {
  const src = variant === 'dark' ? '/awan-larat-dark.svg' : '/awan-larat-light.svg';

  return (
    <div
      className={`w-full overflow-hidden pointer-events-none select-none ${className}`}
      style={{ height: 40 }}
      aria-hidden
    >
      <div
        style={{
          width: '100%',
          height: 40,
          backgroundImage: `url('${src}')`,
          backgroundSize: '240px 40px',
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'center',
          opacity,
        }}
      />
    </div>
  );
}
