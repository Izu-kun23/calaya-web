'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import Picture from './Picture';
import { cardSpan, swipe, swipeItem, zoom } from './styles';

const control = 'grid size-12 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink';

function shape(items) {
  if (items.length === 1) return 'aspect-[4/3] md:aspect-[21/9]';
  return items.length === 4 || items.length > 6 ? 'aspect-[4/5]' : 'aspect-[4/3]';
}

// Pictures and videos with captions. Each one opens full size in a dialog.
export default function Gallery({ items }) {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const item = open === null ? null : items[open];

  useEffect(() => {
    if (open === null) return undefined;
    if (!dialog.current.open) dialog.current.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  const step = (by) => setOpen((current) => (current + by + items.length) % items.length);
  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  };

  return (
    <>
      <ul className={`gap-x-4 gap-y-10 md:grid-cols-12 ${items.length > 2 ? swipe : 'grid'}`}>
        {items.map((photo, index) => (
          <li key={photo.src + photo.title} data-reveal className={`${cardSpan(index, items.length)} ${items.length > 2 ? swipeItem : ''}`}>
            <button type="button" onClick={() => setOpen(index)} aria-label={`${photo.video ? 'Play video' : 'View full size'}: ${photo.title}`} className="group relative block w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4">
              <Picture src={photo.src} alt={photo.alt || photo.title} fit={photo.fit} sizes={items.length === 1 ? '100vw' : '(min-width: 768px) 50vw, 100vw'} className={shape(items)} imageClassName={zoom} />
              <span aria-hidden="true" className={`absolute grid place-items-center rounded-full bg-white text-ink ${photo.video ? 'left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2' : 'bottom-4 right-4 size-11 transition-colors group-hover:bg-brand group-hover:text-white'}`}>
                {photo.video ? <Play className="ml-0.5 size-6 fill-current" /> : <Expand className="size-4" />}
              </span>
            </button>
            <h3 className="mt-5 text-xl leading-snug">{photo.title}</h3>
            {photo.text && <p className="mt-1.5 max-w-[560px] text-base leading-normal text-ink/70">{photo.text}</p>}
          </li>
        ))}
      </ul>

      <dialog ref={dialog} data-lenis-prevent onClose={() => setOpen(null)} onKeyDown={onKeyDown} aria-label={item?.title} className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-white backdrop:bg-ink">
        {item && (
          <div className="flex h-full flex-col gap-5 p-5 md:p-8">
            <div className="flex items-center justify-between">
              <p className="text-[15px] text-white/70">{open + 1} of {items.length}</p>
              <button type="button" onClick={() => dialog.current.close()} className={control} aria-label="Close"><X className="size-5" /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              {item.video ? (
                <iframe src={`https://www.youtube-nocookie.com/embed/${item.video}?autoplay=1${item.start ? `&start=${item.start}` : ''}`} title={item.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="mx-auto aspect-video h-auto max-h-full w-full max-w-[1200px] rounded-lg" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element -- shown at its own size, from the original file
                <img src={item.src} alt={item.alt || item.title} className={`mx-auto h-full w-auto max-w-full object-contain ${item.fit === 'contain' ? 'rounded-lg bg-white' : ''}`} />
              )}
            </div>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-xl font-medium">{item.title}</p>
                {item.text && <p className="mt-1 max-w-[640px] text-base text-white/70">{item.text}</p>}
              </div>
              {items.length > 1 && (
                <div className="flex shrink-0 gap-2">
                  <button type="button" onClick={() => step(-1)} className={control} aria-label="Previous"><ChevronLeft className="size-5" /></button>
                  <button type="button" onClick={() => step(1)} className={control} aria-label="Next"><ChevronRight className="size-5" /></button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
