import { useState } from 'react';

/**
 * Fallback component for missing images
 * @param {Object} props
 * @param {string} props.alt
 * @param {string} props.className
 */
export function ImageFallback({ alt, className = '' }) {
  return (
    <div className={`bg-latte flex items-center justify-center overflow-hidden text-coffee/40 font-medium text-sm ${className}`}>
      <span className="px-4 text-center">{alt || 'Image'}</span>
    </div>
  );
}

/**
 * Smart image component that falls back to ImageFallback if src is missing or fails
 * @param {Object} props
 * @param {string} props.src
 * @param {string} props.alt
 * @param {string} props.className
 */
export function SmartImage({ src, alt, className = '' }) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return <ImageFallback alt={alt} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}
