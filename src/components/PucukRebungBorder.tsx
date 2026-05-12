interface PucukRebungBorderProps {
  variant?: 'light' | 'dark';
  opacity?: number;
  className?: string;
}

export default function PucukRebungBorder({
  variant = 'dark',
  opacity = 0.55,
  className = '',
}: PucukRebungBorderProps) {
  const src = variant === 'dark' ? '/pucuk-rebung-dark.svg' : '/pucuk-rebung-light.svg';
  return (
    <div
      className={`w-full overflow-hidden pointer-events-none select-none ${className}`}
      style={{ height: 36 }}
      aria-hidden
    >
      <div
        style={{
          width: '100%',
          height: 36,
          backgroundImage: `url('${src}')`,
          backgroundSize: '240px 36px',
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'center',
          opacity,
        }}
      />
    </div>
  );
}
