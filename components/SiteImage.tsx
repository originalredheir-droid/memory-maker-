'use client';

import Image from 'next/image';
import { Package } from 'lucide-react';
import { useState } from 'react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export default function SiteImage({
  src,
  alt,
  className = 'object-cover',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  fallbackLabel,
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-pastel-warm-cream via-pastel-peach/60 to-pastel-sage/50 p-4 text-center">
        <Package className="w-7 h-7 text-primary/70" aria-hidden="true" />
        <span className="text-xs font-medium text-on-surface-variant max-w-[180px] leading-snug">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
