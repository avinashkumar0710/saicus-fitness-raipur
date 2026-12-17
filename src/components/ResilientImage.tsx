import {useEffect, useState} from 'react';
import {Dumbbell} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-zinc-100 border border-zinc-200 p-6 text-center ${className}`}
      >
        <Dumbbell className="w-8 h-8 text-red-600 mb-3" strokeWidth={1.5} />
        <p className="font-display text-lg font-semibold tracking-wide text-zinc-900">
          {fallbackTitle ?? 'Saicus Fitness · Floor 7'}
        </p>
        <p className="text-xs text-zinc-600 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
