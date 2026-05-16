import { useState } from 'react';
import { img, isVideo } from '@/lib/images';
import Placeholder from './Placeholder';

interface ImgProps {
  /** slot name, e.g. "products/glow-70mg" */
  slot: string;
  alt: string;
  className?: string;
  /** wrapper class — controls aspect / size */
  wrapClass?: string;
  eager?: boolean;
  label?: string;
}

/** Smart media: resolves a real photo/video, else a graceful placeholder. */
export default function Img({
  slot,
  alt,
  className = '',
  wrapClass = '',
  eager = false,
  label,
}: ImgProps) {
  const url = img(slot);
  const [failed, setFailed] = useState(false);

  if (!url || failed) {
    return (
      <div className={wrapClass}>
        <Placeholder label={label} />
      </div>
    );
  }

  if (isVideo(url)) {
    return (
      <div className={wrapClass}>
        <video
          className={className}
          src={url}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className={wrapClass}>
      <img
        className={className}
        src={url}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
