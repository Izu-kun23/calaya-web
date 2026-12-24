import Image from 'next/image';
import Clients, { allClients } from '../../src/components/page/Clients';
import ContactBand from '../../src/components/page/ContactBand';
import PageHero from '../../src/components/page/PageHero';
import Picture from '../../src/components/page/Picture';
import SectionHead from '../../src/components/page/SectionHead';
import { body, container, section, statement } from '../../src/components/page/styles';
import PillButton from '../../src/components/ui/PillButton';

export const metadata = {
  title: 'About us | Calaya Engineering',
  description: 'Calaya Engineering Services Limited has delivered oil and gas services since 2005, from Nigeria to Africa, Europe and Asia.',
};

const flags = '/assets/flags/';
const presence = [
  ['Nigeria', 'Flag_of_Nigeria.png'], ['Equatorial Guinea', 'first_flag_of_equatorial_guinea.png'], ['Congo', 'Flag_of_the_Republic_of_the_Congo.svg.png'],
  ['Ghana', 'Flag_of_Ghana.svg.png'], ['Angola', 'Flag-Angola (1).png'], ['Mozambique', 'Flag_of_Mozambique.svg.png'],
  ['Malaysia', 'Flag_of_Malaysia.svg.png'], ['Spain', 'Flag_of_Spain.svg.png'], ['United Kingdom', 'Flag_of_the_United_Kingdom_(1-2).svg.webp'],
];

const strengths = [
  ['20,000+', 'Projects completed', 'Successfully delivered across Africa with excellence and precision.'],
  ['47,890', 'Happy customers', 'Lasting relationships with satisfied clients who trust our expertise and service quality.'],
  ['450+', 'Team members', 'Skilled professionals committed to delivering exceptional results and innovation.'],
];

export default function AboutPage() {
  return (
    <div className="bg-white text-ink">
      <PageHero label="About us" title="Delivering excellence since 2005." intro="One of the leading oil and gas service providers, with a robust track record for excellence in service delivery." image={{ src: '/assets/heroes/technical-manpower-4k.jpg', alt: 'Calaya technicians working on a wellhead' }} />

      <section className={section}>
        <div className={container}>
          <p data-lines className={`max-w-[1120px] font-medium tracking-[-.02em] ${statement} lg:!text-[48px] lg:!leading-[1.15]`}>We pair keen knowledge of the oil and gas industry with credible OEM partners, and deliver on schedule for clients at every scale.</p>
          <div className="mt-16 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div data-reveal className="lg:col-span-7"><Picture src="/clean_grouns.jpg" alt="The Calaya team outside the Port Harcourt office" sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/3]" /></div>
            <div data-reveal className={`grid gap-5 lg:col-span-5 ${body}`}>
              <p>Calaya Engineering Services Limited was incorporated in 2005 under the laws of the Federal Republic of Nigeria. It is also incorporated in Equatorial Guinea, Ghana, the United Kingdom, Congo, Angola, Spain and Malaysia.</p>
              <p>Since inception, Calaya has partnered strategically with multinational OEMs and ODMs to deploy cutting-edge technologies. The aim on every project is the same: minimize cost, save time, preserve assets for the long term, and increase revenue for our clients.</p>
              <div className="mt-3"><PillButton href="/products">Our partners</PillButton></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Our key strengths" className="mb-24 bg-steel py-20 text-white md:mb-36 md:py-28">
        <dl className={`${container} grid gap-x-8 gap-y-12 md:grid-cols-3`}>
          {strengths.map(([value, label, text]) => (
            <div key={label} data-reveal className="border-t border-white/30 pt-6">
              <dt className="text-lg">{label}</dt>
              <dd>
                <span className="mt-6 block text-[56px] font-medium leading-none tracking-[-.03em] lg:text-[88px]">{value}</span>
                <span className="mt-6 block max-w-[340px] text-base leading-relaxed text-white/80">{text}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={section}>
        <div className={container}>
          <SectionHead title="Local teams, nine countries" text="Local expertise and global standards on every project, for consistent quality wherever the asset is." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
            {presence.map(([country, flag]) => (
              <li key={country} data-reveal className="flex items-center gap-5 rounded-lg bg-paper p-6 text-xl font-medium tracking-[-.01em]">
                <span className="relative block h-9 w-14 shrink-0 overflow-hidden rounded-sm"><Image src={flags + flag} alt="" fill sizes="56px" className="object-cover" /></span>{country}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Clients clients={allClients} title="Trusted across the oil and gas industry." />
      <ContactBand />
    </div>
  );
}
