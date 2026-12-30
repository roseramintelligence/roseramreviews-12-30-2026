import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  darkCaption?: boolean;
}

export function EditorialImage({
  src,
  alt,
  title,
  caption,
  aspectClass = 'aspect-[16/9]',
  className = '',
  priority = false,
  darkCaption = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={className}>
      <div
        className={`relative w-full overflow-hidden bg-[#09090B] border border-[#27272A] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            title={title || alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#09090B] to-[#18181B] text-[#E4E4E7]">
            <ShieldAlert className="w-8 h-8 mb-2 text-[#DC2626]" />
            <span className="font-editorial text-sm font-semibold text-white">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-2.5 text-xs font-editorial italic leading-relaxed ${
            darkCaption ? 'text-[#A1A1AA]' : 'text-[#52525B]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
