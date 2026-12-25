import { ArrowDown, ArrowRight } from 'lucide-react';
import Cards, { Points } from '../../../src/components/page/Cards';
import Clients from '../../../src/components/page/Clients';
import ContactBand from '../../../src/components/page/ContactBand';
import Gallery from '../../../src/components/page/Gallery';
import PageHero from '../../../src/components/page/PageHero';
import PartnerCard from '../../../src/components/page/PartnerCard';
import SectionHead from '../../../src/components/page/SectionHead';
import { body, container, section, sectionTitle, swipe, swipeItem } from '../../../src/components/page/styles';
import ArrowLink from '../../../src/components/ui/ArrowLink';
import { getPartner } from '../../../src/content/partners';
import { getService, services } from '../../../src/content/services';

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { title, intro } = getService((await params).slug);
  return { title: `${title} | Calaya Engineering`, description: intro };
}

function Discipline({ item, tone }) {
  // Some features only repeat a service card's title; listing them again adds nothing.
  const titles = item.services.map(({ title }) => title.toLowerCase());
  const features = item.features.filter((feature) => !titles.includes(feature.toLowerCase()));

  return (
    <section id={item.id} className={`${section} ${tone}`}>
      <div className={container}>
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <h2 data-lines className={`lg:col-span-6 ${sectionTitle}`}>{item.title}</h2>
          <div data-reveal className="lg:col-span-6 lg:pt-2">
            <p className="text-xl leading-snug lg:text-2xl">{item.description}</p>
            <p className={`mt-6 ${body}`}>{item.overview}</p>
          </div>
        </div>

        {item.photos.length > 0 && <div className="mt-14 md:mt-16"><Gallery items={item.photos} /></div>}

        {item.process && (
          <ol className="mt-14 grid gap-px overflow-hidden rounded-lg bg-ink/10 sm:grid-cols-2 lg:grid-cols-7">
            {item.process.map((step, index) => (
              <li key={step} className={`flex min-h-32 flex-col justify-between bg-steel-tint p-5 lg:min-h-56 ${index === item.process.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                <ArrowRight aria-hidden="true" className="size-5" />
                <span className="text-lg font-medium leading-tight tracking-[-.01em]">{step}</span>
              </li>
            ))}
          </ol>
        )}

        <h3 className="mt-20 text-[28px] leading-tight lg:text-[34px]">Our services</h3>
        <div className="mt-8"><Cards items={item.services} /></div>

        {item.applications && (
          <div className="mt-20 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <h3 className="text-[28px] leading-tight lg:col-span-4 lg:text-[34px]">Where we apply it</h3>
            <ul className="grid sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
              {item.applications.map((application) => <li key={application} className="border-t border-ink/15 py-4 text-lg leading-snug">{application}</li>)}
            </ul>
          </div>
        )}

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          {features.length > 0 && (
            <div data-reveal className="flex flex-col justify-between rounded-lg bg-steel-tint p-6 md:p-10 lg:col-span-7">
              <h3 className="text-[28px] leading-tight">Key features</h3>
              <Points items={features} className="mt-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-4" />
            </div>
          )}
          <div data-reveal className={`rounded-lg bg-steel p-6 text-white md:p-10 ${features.length ? 'lg:col-span-5' : 'grid gap-x-12 lg:col-span-12 lg:grid-cols-12'}`}>
            <h3 className={`text-[28px] leading-tight ${features.length ? '' : 'lg:col-span-5'}`}>Key benefits</h3>
            <ul className={features.length ? 'mt-5' : 'mt-5 lg:col-span-7 lg:mt-0'}>
              {item.benefits.map((benefit) => <li key={benefit} className="border-t border-white/25 py-3.5 text-lg leading-snug first:border-0">{benefit}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function ServicePage({ params }) {
  const service = getService((await params).slug);
  const { title, intro, hero, sections, technologies } = service;

  return (
    <div className="bg-white text-ink">
      <PageHero label="Services" title={title} intro={intro} image={hero} />

      {sections.length > 1 && (
        <nav aria-label="On this page" className={`${section} tone-white`}>
          <ul className={`${container} grid gap-2 sm:grid-cols-2 md:gap-4 ${sections.length === 4 ? 'lg:grid-cols-4' : sections.length === 3 ? 'lg:grid-cols-3' : ''}`}>
            {sections.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="group flex h-full items-center justify-between gap-6 rounded-lg bg-card p-5 md:min-h-28 md:flex-col md:items-start md:gap-8 md:p-6 text-xl font-medium leading-tight tracking-[-.01em] transition-colors duration-500 hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink lg:min-h-44">
                  {item.title}
                  <ArrowDown aria-hidden="true" className="size-5 shrink-0 transition-transform duration-500 group-hover:translate-y-1" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {sections.map((item, index) => <Discipline key={item.id} item={item} tone={index % 2 || sections.length === 1 ? 'tone-mist' : 'tone-white'} />)}

      {technologies.length > 0 && (
        <section className={`${section} tone-sky`}>
          <div className={container}>
            <SectionHead label="Technologies" title="Technologies we use" text="Partners and equipment behind this service." action={<ArrowLink href="/products">All products and partners</ArrowLink>} />
            <ul className={`mt-12 gap-4 md:mt-14 md:grid-cols-2 ${swipe} ${technologies.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
              {technologies.map((slug) => <li key={slug} data-reveal className={`flex ${swipeItem}`}><PartnerCard partner={getPartner(slug)} className="w-full" /></li>)}
            </ul>
          </div>
        </section>
      )}

      <Clients />
      <ContactBand />
    </div>
  );
}
