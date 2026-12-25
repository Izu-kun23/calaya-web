import ArrowLink from '../src/components/ui/ArrowLink';
import PillButton from '../src/components/ui/PillButton';
import PageHero from '../src/components/page/PageHero';

export const metadata = { title: 'Page not found | Calaya Engineering' };

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] items-center tone-sky text-ink [&>section]:w-full">
      <PageHero label="Error 404" title="Page not found." intro="The page may have moved, or the address may be incorrect. These links will get you back on track.">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-ink/15 pt-10">
          <PillButton href="/" tone="brand">Return home</PillButton>
          <ArrowLink href="/services/inspection">Services</ArrowLink>
          <ArrowLink href="/products">Products and partners</ArrowLink>
          <ArrowLink href="/contact">Contact</ArrowLink>
        </div>
      </PageHero>
    </div>
  );
}
