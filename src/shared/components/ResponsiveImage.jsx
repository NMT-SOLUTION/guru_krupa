import { resolveApiMediaUrl } from '../../app/apiClient';

export default function ResponsiveImage({
  mediaKey,
  customSrc = '',
  alt = '',
  className = '',
  pictureClassName = '',
  style,
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
}) {
  // If CMS provided a custom non-preset URL, render it directly
  const trimmedCustom =
    typeof customSrc === 'string' && !customSrc.startsWith('preset:')
      ? customSrc.trim()
      : '';

  if (trimmedCustom) {
    return (
      <img
        src={resolveApiMediaUrl(trimmedCustom)}
        alt={alt}
        className={className}
        style={style}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
      />
    );
  }

  return (
    <picture className={pictureClassName || undefined}>
      {/* Mobile viewport <= 640px */}
      <source
        media="(max-width: 640px)"
        srcSet={`/media/mobile/${mediaKey}.webp`}
        type="image/webp"
      />
      <source
        media="(max-width: 640px)"
        srcSet={`/media/mobile/${mediaKey}.jpg`}
        type="image/jpeg"
      />
      {/* Tablet viewport 641px - 1024px */}
      <source
        media="(max-width: 1024px)"
        srcSet={`/media/tablet/${mediaKey}.webp`}
        type="image/webp"
      />
      <source
        media="(max-width: 1024px)"
        srcSet={`/media/tablet/${mediaKey}.jpg`}
        type="image/jpeg"
      />
      {/* Desktop viewport > 1024px */}
      <source srcSet={`/media/desktop/${mediaKey}.webp`} type="image/webp" />
      <img
        src={`/media/desktop/${mediaKey}.jpg`}
        alt={alt}
        className={className}
        style={style}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
      />
    </picture>
  );
}
