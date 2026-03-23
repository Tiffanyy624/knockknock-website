import React from 'react';

interface PlaceholderProps {
  width?: string;
  height?: string;
  text?: string;
  className?: string;
}

export default function Placeholder({ width = '100%', height = '100%', text = 'Image Placeholder', className = '' }: PlaceholderProps) {
  return (
    <div 
      className={`bg-gray-100 flex items-center justify-center rounded-2xl border border-gray-200 text-gray-400 font-medium text-sm ${className}`}
      style={{ width, height }}
    >
      {text}
    </div>
  );
}
