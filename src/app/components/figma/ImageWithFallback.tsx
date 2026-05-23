import React, { useEffect, useState } from 'react';
import { ChefHat } from 'lucide-react';

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

export interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  dishName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  style,
  className,
  fallbackSrc,
  dishName,
  ...rest
}: ImageWithFallbackProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [didError, setDidError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setDidError(false);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setDidError(true);
  };

  if (didError) {
    return (
      <div
        className={`menu-image-fallback flex flex-col items-center justify-center w-full h-full ${className ?? ''}`}
        style={style}
        role="img"
        aria-label={alt ?? 'Dish image unavailable'}
      >
        <ChefHat className="text-[#D4AF37]/60 mb-2" size={40} strokeWidth={1.25} />
        <span className="text-[#FAF6F1]/80 text-sm font-medium tracking-wide px-4 text-center">
          {dishName ?? alt ?? 'Culinary delight'}
        </span>
        <img
          src={ERROR_IMG_SRC}
          alt=""
          className="sr-only"
          {...rest}
          data-original-url={src}
        />
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      decoding="async"
      {...rest}
      onError={handleError}
    />
  );
}
