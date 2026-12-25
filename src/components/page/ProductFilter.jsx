'use client';

import { useState } from 'react';
import SectionHead from './SectionHead';
import { container, section, swipe, swipeItem } from './styles';

function Grid({ items, row = false }) {
  // Two wide cards on top when the count would leave a gap in rows of four.
  const wide = items.length % 4 === 2;
  return (
    <ul className={`gap-4 md:grid-cols-2 lg:grid-cols-4 ${row ? swipe : 'grid'}`}>
      {items.map((item, index) => <li key={item.slug} className={`flex ${row ? swipeItem : ''} ${wide && index < 2 ? 'lg:col-span-2' : ''}`}>{item.card}</li>)}
    </ul>
  );
}

// Everything in its groups, or one flat grid when a type of work is chosen.
export default function ProductFilter({ types, groups, items }) {
  const [type, setType] = useState(null);
  const options = [[null, 'All', items.length], ...types.map((name) => [name, name, items.filter((item) => item.type === name).length])];
  const shown = type ? items.filter((item) => item.type === type) : items;

  return (
    <>
      <div className={`tone-white pt-8 ${type ? 'pb-24 md:pb-32' : ''}`}>
        <div className={container}>
          <div role="group" aria-label="Filter by type of work" className="swipe-row flex gap-2 max-md:-mx-5 max-md:overflow-x-auto max-md:px-5 max-md:pb-1 md:flex-wrap">
          {options.map(([value, label, count]) => (
            <button key={label} type="button" aria-pressed={type === value} onClick={() => setType(value)} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${type === value ? 'bg-ink text-white' : 'bg-card text-ink hover:bg-card-hover'}`}>
              {label}<span className={type === value ? 'text-white/70' : 'text-ink/60'}>{count}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{shown.length} products and partners shown</p>
        {type && <div className="mt-10"><Grid items={shown} /></div>}
        </div>
      </div>
      {!type && groups.map((group, index) => (
        <section key={group.title} className={`${section} ${index % 2 ? 'tone-sky' : 'tone-white'} ${index === 0 ? '!pt-16 md:!pt-20' : ''}`}>
          <div className={container}>
            <SectionHead title={group.title} text={group.text} />
            <div className="mt-10 md:mt-12"><Grid row items={group.slugs.map((slug) => items.find((item) => item.slug === slug))} /></div>
          </div>
        </section>
      ))}
    </>
  );
}
