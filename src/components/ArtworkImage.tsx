import { useState } from 'react';

interface ArtworkImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export default function ArtworkImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
  loading = 'lazy',
  fallbackTitle,
}: ArtworkImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#201E1C] border border-[#B69A70]/25 px-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#B69A70]/70 mb-3"
        >
          <path
            d="M12 2L20 20H16.6L12 9.4L7.4 20H4L12 2Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line x1="7.5" y1="15.5" x2="16.5" y2="15.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-serif text-lg text-[#F2EEE5]/85">
          {fallbackTitle || alt}
        </span>
        <span className="mt-1 text-xs text-[#B69A70]/80">ALA Sculpture Archive</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1D1B19] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
