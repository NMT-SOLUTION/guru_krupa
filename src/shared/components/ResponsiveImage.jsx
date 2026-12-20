import { resolveApiMediaUrl } from '../../app/apiClient';

export default function ResponsiveImage({
  mediaKey,
  customSrc = '',
  alt = '',
  className = '',
  pictureClassName = 'gk-picture',
  tabletMaxWidth = 1024,
  mobileMaxWidth = 640,
  style,
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  ariaHidden,
}) {
  const trimmedCustom =
    typeof customSrc === 'string' && !customSrc.startsWith('preset:')
      ? customSrc.trim()
      : '';

  if (trimmedCustom) {
    return (
      <img
        src={resolveApiMediaUrl(trimmedCustom)}
        alt={alt}
        className={className || undefined}
        style={style}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        aria-hidden={ariaHidden}
      />
    );
  }

  return (
    <picture className={pictureClassName || undefined}>
      {/* Mobile viewport */}
      <source
        media={`(max-width: ${mobileMaxWidth}px)`}
        srcSet={`/media/mobile/${mediaKey}.webp`}
        type="image/webp"
      />
      <source
        media={`(max-width: ${mobileMaxWidth}px)`}
        srcSet={`/media/mobile/${mediaKey}.jpg`}
        type="image/jpeg"
      />
      {/* Tablet viewport */}
      <source
        media={`(max-width: ${tabletMaxWidth}px)`}
        srcSet={`/media/tablet/${mediaKey}.webp`}
        type="image/webp"
      />
      <source
        media={`(max-width: ${tabletMaxWidth}px)`}
        srcSet={`/media/tablet/${mediaKey}.jpg`}
        type="image/jpeg"
      />
      {/* Desktop viewport */}
      <source srcSet={`/media/desktop/${mediaKey}.webp`} type="image/webp" />
      <img
        src={`/media/desktop/${mediaKey}.jpg`}
        alt={alt}
        className={className || undefined}
        style={style}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        aria-hidden={ariaHidden}
      />
    </picture>
  );
}
