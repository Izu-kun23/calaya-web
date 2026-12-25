import Image from 'next/image';

// Fills its frame. Products photographed on white use fit="contain" and blend into the paper card.
export default function Picture({ src, alt = '', fit = 'cover', position, sizes, priority = false, className = '', imageClassName = '' }) {
  return (
    <span className={`relative block overflow-hidden rounded-lg bg-paper ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        style={position ? { objectPosition: position } : undefined}
        className={`${fit === 'contain' ? 'object-contain p-6 mix-blend-multiply md:p-10' : 'object-cover'} ${imageClassName}`}
      />
    </span>
  );
}
