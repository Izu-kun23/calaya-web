// Type and layout classes shared by every page.
export const container = 'mx-auto w-full max-w-[1440px] px-5 md:px-10';
export const sectionTitle = 'text-[34px] leading-[1.12] md:text-[44px] lg:text-[56px] lg:leading-[1.07]';
export const statement = 'text-[28px] leading-[1.2] md:text-[36px] lg:text-[42px]';
export const body = 'text-base leading-relaxed text-ink/70 lg:text-lg';
// Pair with a tone-* class from globals.css.
export const section = 'band';
// Order of background colours for pages built from a list of sections.
const cycle = ['tone-white', 'tone-mist', 'tone-white', 'tone-sky'];
export const toneAt = (index) => cycle[index % cycle.length];
export const zoom = 'transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]';

// On phones a long list becomes one row to swipe through; from tablet up it is a grid (each list adds its own columns).
export const swipe = 'swipe-row max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:px-5 max-md:[scroll-padding-inline:1.25rem] md:grid';
export const swipeItem = 'max-md:w-[78vw] max-md:max-w-[340px] max-md:shrink-0 max-md:snap-start';

// Column spans that leave no gap at the end of a card grid, whatever the count.
const spans = {
  1: ['lg:col-span-12'],
  2: ['lg:col-span-6'],
  3: ['lg:col-span-4'],
  4: ['lg:col-span-3'],
  5: ['lg:col-span-6', 'lg:col-span-6', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4'],
  6: ['lg:col-span-4'],
  7: ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4'],
  8: ['lg:col-span-3'],
};

export function cardSpan(index, count) {
  const row = spans[count] || spans[6];
  const tablet = count % 2 === 1 && index === count - 1 && count > 1 ? 'md:col-span-12' : 'md:col-span-6';
  return `${count === 1 ? 'md:col-span-12' : tablet} ${row[index % row.length]}`;
}
