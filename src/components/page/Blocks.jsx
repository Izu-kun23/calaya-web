import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import Cards, { Points } from './Cards';
import Gallery from './Gallery';
import Picture from './Picture';
import SectionHead from './SectionHead';
import { body, container, section, sectionTitle, statement, toneAt } from './styles';

function Split({ label, title, text, points, image, reverse }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-6 ${reverse ? 'lg:order-2 lg:col-start-7' : ''}`}>
        {label && <div className="mb-5"><SectionLabel>{label}</SectionLabel></div>}
        <h2 data-lines className={`max-w-[600px] ${statement}`}>{title}</h2>
        <div data-reveal className={`mt-6 grid max-w-[600px] gap-4 ${body}`}>{text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        {points && <Points items={points} className="mt-8 max-w-[600px] border-t border-ink/15 pt-8 sm:grid-cols-2 sm:gap-x-8" />}
      </div>
      <div data-reveal className={reverse ? 'lg:order-1 lg:col-span-5 lg:col-start-1 lg:row-start-1' : 'lg:col-span-5 lg:col-start-8'}>
        <Picture {...image} sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[4/3] lg:aspect-square" />
      </div>
    </div>
  );
}

function List({ title, text, items, steel }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <h2 data-lines className={`max-w-[480px] ${items.length ? 'lg:col-span-5' : 'lg:col-span-4'} ${statement}`}>{title}</h2>
      {items.length > 0 ? (
        <ul className={`grid content-start lg:col-span-7 ${items.length > 6 || !steel ? 'sm:grid-cols-2 sm:gap-x-10' : ''}`}>
          {items.map((item) => <li key={item} className={`border-t py-5 text-lg leading-snug lg:text-xl ${steel ? 'border-white/25' : 'border-ink/15'}`}>{item}</li>)}
        </ul>
      ) : <p className="max-w-[640px] text-lg leading-relaxed text-white/85 lg:col-span-7 lg:col-start-6 lg:text-xl">{text}</p>}
    </div>
  );
}

function Specs({ items }) {
  return (
    <dl className={`grid gap-x-6 gap-y-10 ${items.length === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'}`}>
      {items.map(([value, label]) => (
        <div key={label} data-reveal className="flex flex-col-reverse justify-end border-t border-ink/20 pt-6">
          <dt className="mt-3 max-w-[260px] text-base leading-snug text-ink/70 lg:text-lg">{label}</dt>
          <dd className="whitespace-nowrap text-[40px] font-medium leading-none tracking-[-.03em] md:text-[56px] lg:text-[72px]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Compare({ before, after }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[before, after].map((side) => (
        <figure key={side.src} data-reveal>
          <Picture src={side.src} alt={side.alt} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3]" />
          <figcaption className="mt-4 text-lg font-medium">{side.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Toolstring({ items }) {
  return (
    <ul className="rounded-lg border border-ink/10 bg-white">
      {items.map(({ title, small, ...image }) => (
        <li key={title} className="grid items-center gap-6 border-b border-ink/10 p-6 last:border-0 md:p-8 lg:grid-cols-12 lg:gap-12">
          <h3 className="text-[22px] leading-tight lg:col-span-4">{title}</h3>
          <Image {...image} alt="" sizes="(min-width: 1024px) 60vw, 100vw" className={`h-auto w-full lg:col-span-8 ${small ? 'max-w-[320px]' : ''}`} />
        </li>
      ))}
    </ul>
  );
}

function Cases({ items }) {
  return (
    <div className="border-b border-ink/15">
      {items.map((item) => (
        <details key={item.title} className="group border-t border-ink/15">
          <summary className="grid cursor-pointer list-none items-center gap-x-8 gap-y-2 py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink md:grid-cols-[1fr_1fr_auto] [&::-webkit-details-marker]:hidden">
            <h3 className="text-[22px] leading-tight lg:text-[26px]">{item.title}</h3>
            <p className="text-base text-ink/70">{item.result}</p>
            <span aria-hidden="true" className="hidden size-11 place-items-center rounded-full bg-card transition-colors group-hover:bg-steel-tint md:grid"><ChevronDown className="size-5 transition-transform duration-300 group-open:rotate-180" /></span>
          </summary>
          <div className="grid gap-10 pb-12 pt-2 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className={`max-w-[720px] ${body}`}>{item.text}</p>
              {item.image && <Picture {...item.image} sizes="(min-width: 1024px) 50vw, 100vw" className="mt-8 aspect-[4/3] max-w-[720px]" />}
            </div>
            <dl className="grid content-start gap-6 rounded-lg bg-card p-6 lg:col-span-5 lg:p-8">
              {[['Client', item.client], ['Application', item.application], ['Products', item.products]].map(([term, value]) => (
                <div key={term}><dt className="text-[15px] text-ink/70">{term}</dt><dd className="mt-1 text-lg font-medium leading-snug">{value}</dd></div>
              ))}
              <div><dt className="text-[15px] text-ink/70">Details</dt><dd className="mt-3"><Points items={item.details} /></dd></div>
            </dl>
          </div>
        </details>
      ))}
    </div>
  );
}

const withHead = { cards: Cards, compare: Compare, toolstring: Toolstring, gallery: Gallery, cases: Cases };

const isSteel = (block) => block.type === 'list' && block.tone === 'steel';

// Background of every block, plus as many sections as the page adds after them.
export function blockTones(blocks, after = 0) {
  let step = 0;
  return [...blocks, ...Array(after).fill({})].map((block) => (isSteel(block) ? 'tone-steel' : toneAt(step++)));
}

export default function Blocks({ blocks }) {
  const tones = blockTones(blocks);
  return blocks.map((block, index) => {
    const Body = withHead[block.type];
    return (
      <section key={index} className={`${section} ${tones[index]}`}>
        <div className={container}>
          {block.type === 'split' && <Split {...block} />}
          {block.type === 'list' && <List {...block} steel={isSteel(block)} />}
          {block.type === 'specs' && <Specs {...block} />}
          {block.type === 'statement' && <p data-lines className={`max-w-[1080px] font-medium tracking-[-.02em] ${sectionTitle} lg:!text-[48px] lg:!leading-[1.15]`}>{block.text}</p>}
          {Body && (
            <>
              <SectionHead label={block.label} title={block.title} text={block.text} />
              <div className="mt-12 md:mt-14">
                {block.type === 'compare' ? <Body before={block.before} after={block.after} /> : <Body items={block.items} />}
              </div>
            </>
          )}
        </div>
      </section>
    );
  });
}
