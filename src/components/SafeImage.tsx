import {useState} from 'react';
import {Construction} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({src, alt, className = '', fallbackLabel = 'Sample photo'}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#27272A] to-[#18181B] text-[#FACC15] p-6 text-center ${className}`}
      >
        <Construction className="h-8 w-8 stroke-[1.75]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-zinc-200">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
