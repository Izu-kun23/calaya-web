import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Blocks, { blockTones } from '../../../src/components/page/Blocks';
import ContactBand from '../../../src/components/page/ContactBand';
import PartnerCard from '../../../src/components/page/PartnerCard';
import Picture from '../../../src/components/page/Picture';
import SectionHead from '../../../src/components/page/SectionHead';
import { container, section, statement, swipe, swipeItem } from '../../../src/components/page/styles';
import ArrowLink from '../../../src/components/ui/ArrowLink';
import PillButton from '../../../src/components/ui/PillButton';
import SectionLabel from '../../../src/components/ui/SectionLabel';
import { getPartner, partnerLabel, partners } from '../../../src/content/partners';
import { getService } from '../../../src/content/services';

export const dynamicParams = false;
export const generateStaticParams = () => partners.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { name, intro } = getPartner((await params).slug);
  return { title: `${name} | Calaya Engineering`, description: intro };
}

export default async function PartnerPage({ params }) {
  const partner = getPartner((await params).slug);
  const { name, type, intro, logo, image, services, blocks } = partner;
  // Start after the current partner so neighbours differ from page to page, then top up from the same services.
  const start = partners.indexOf(partner) + 1;
  const others = [...partners.slice(start), ...partners.slice(0, start - 1)].filter((other) => !other.unlisted);
  const sameType = others.filter((other) => other.type === type);
  const sameService = others.filter((other) => other.type !== type && other.services.some((item) => services.includes(item)));
  const related = [...sameType, ...sameService].slice(0, 3);
  const relatedTitle = sameType.length < 3 ? 'Related technologies' : `More in ${type.replace(/^[A-Z]/, (letter) => letter.toLowerCase())}`;
  const tones = blockTones(blocks, 2);

  return (
    <div className="bg-white text-ink">
      <section className="tone-sky pb-20 pt-28 md:pb-28 md:pt-36">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-12 lg:gap-12`}>
          <div className="lg:col-span-6">
            <div className="hero-fade"><SectionLabel>{type}</SectionLabel></div>
            <h1 className="mt-5 max-w-[620px] text-[clamp(2.4rem,10vw,3.25rem)] leading-[1.08] lg:text-[64px]">
              <span className="hero-line"><span style={{ '--delay': '.1s' }}>{name}</span></span>
            </h1>
            <div className="hero-fade" style={{ '--delay': '.35s' }}>
              <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-ink/70 lg:text-xl">{intro}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-6">
                <PillButton href="/contact" tone="brand">Ask about this</PillButton>
                {logo && (
                  <span className="inline-flex h-16 items-center rounded-lg border border-ink/10 bg-white px-5" style={{ background: logo.background }}>
                    <Image src={logo.src} width={logo.width} height={logo.height} alt={`${name} logo`} sizes="180px" className="max-h-10 w-auto max-w-[150px] object-contain" />
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="hero-fade lg:col-span-6" style={{ '--delay': '.5s' }}>
            <Picture {...image} priority sizes="(min-width: 1024px) 48vw, 100vw" className={`aspect-[4/3] ${image.fit === 'contain' ? 'border border-ink/10 !bg-white' : ''}`} />
          </div>
        </div>
      </section>

      <Blocks blocks={blocks} />

      <section className={`${section} ${tones[blocks.length]}`}>
        <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
          <h2 data-lines className={`lg:col-span-5 ${statement}`}>Where it fits in our services</h2>
          <ul className="border-b border-ink/15 lg:col-span-7">
            {services.map((serviceSlug) => {
              const service = getService(serviceSlug);
              return (
                <li key={serviceSlug} className="border-t border-ink/15">
                  <Link href={`/services/${serviceSlug}`} className="group grid grid-cols-[1fr_auto] items-center gap-6 py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink">
                    <span>
                      <span className="block text-[26px] font-medium leading-tight tracking-[-.02em] lg:text-[34px]">{service.title}</span>
                      <span className="mt-2 block max-w-[520px] text-base leading-normal text-ink/70">{service.intro}</span>
                    </span>
                    <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-card transition-colors duration-300 group-hover:bg-brand group-hover:text-white"><ArrowUpRight className="size-5" /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className={`${section} ${tones[blocks.length + 1]}`}>
          <div className={container}>
            <SectionHead title={relatedTitle} action={<ArrowLink href="/products">All products and partners</ArrowLink>} />
            <ul className={`mt-12 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3 ${swipe}`}>
              {related.map((other) => <li key={other.slug} data-reveal className={`flex ${swipeItem}`}><PartnerCard partner={other} className="w-full" /></li>)}
            </ul>
          </div>
        </section>
      )}

      <ContactBand title={`Put ${partnerLabel(partner).replace(/^Field joint/, 'the field joint').replace(/^Leak detection/, 'leak detection')} to work.`} />
    </div>
  );
}
