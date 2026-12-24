'use client';

import { useState } from 'react';
import { container, section } from './styles';

export default function ProductFilter({ types, items }) {
  const [type, setType] = useState(null);
  const shown = type ? items.filter((item) => item.type === type) : items;
  const options = [[null, 'All', items.length], ...types.map((name) => [name, name, items.filter((item) => item.type === name).length])];

  return (
    <section aria-label="Products and partners" className={section}>
      <div className={container}>
        <div role="group" aria-label="Filter by type of work" className="swipe-row flex gap-2 border-t border-ink/15 pt-8 max-md:-mx-5 max-md:overflow-x-auto max-md:px-5 max-md:pb-1 md:flex-wrap">
          {options.map(([value, label, count]) => (
            <button key={label} type="button" aria-pressed={type === value} onClick={() => setType(value)} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${type === value ? 'bg-ink text-white' : 'bg-paper text-ink hover:bg-steel-tint'}`}>
              {label}<span className={type === value ? 'text-white/70' : 'text-ink/60'}>{count}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{shown.length} products and partners shown</p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => <li key={item.slug} className="flex">{item.card}</li>)}
        </ul>
      </div>
    </section>
  );
}
