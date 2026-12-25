import Image from 'next/image';
import { Check } from 'lucide-react';
import IconTile from '../ui/IconTile';
import Picture from './Picture';
import { iconFor } from './icons';
import { cardSpan } from './styles';

export function Points({ items, className = '' }) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-snug"><Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={2} />{item}</li>
      ))}
    </ul>
  );
}

function CardMedia({ item }) {
  if (item.images) {
    return (
      <div className="flex h-72 items-center justify-center gap-8 rounded-t-lg border-b border-ink/10 bg-white p-6">
        {item.images.map((src) => <span key={src} className="relative h-full w-14"><Image src={src} alt="" fill sizes="120px" className="object-contain" /></span>)}
      </div>
    );
  }
  return <Picture {...item.image} sizes="(min-width: 1024px) 45vw, 100vw" className={`rounded-b-none ${item.points ? 'aspect-[3/2]' : 'aspect-[4/3]'} ${item.image.fit === 'contain' ? 'border-b border-ink/10 !bg-white' : ''}`} />;
}

// Cards with a picture on top, or an icon when there is no picture.
export default function Cards({ items }) {
  return (
    <ul className="grid gap-4 md:grid-cols-12">
      {items.map((item, index) => {
        const media = item.image || item.images;
        return (
          <li key={item.title} data-reveal className={`flex flex-col rounded-lg bg-paper ${cardSpan(index, items.length)} ${media ? '' : `justify-between gap-6 p-6 md:gap-12 lg:p-8 ${item.plain ? '' : 'md:min-h-[260px]'}`}`}>
            {media ? <CardMedia item={item} /> : item.plain ? null : item.thumb
              ? <Image src={item.thumb} alt="" width={96} height={112} className="h-24 w-20 rounded-lg object-cover" />
              : <IconTile icon={iconFor(item.title)} tint={index % 2 ? 'bg-brand-tint' : 'bg-steel-tint'} />}
            <div className={media ? 'p-6 lg:p-8' : ''}>
              <h3 className="text-[22px] leading-tight lg:text-2xl">{item.title}</h3>
              {item.text && <p className="mt-3 max-w-[520px] text-base leading-relaxed text-ink/70">{item.text}</p>}
              {item.points && <Points items={item.points} className="mt-6 border-t border-ink/15 pt-6" />}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
