import Image from 'next/image';
import ContactBand from '../../src/components/page/ContactBand';
import PageHero from '../../src/components/page/PageHero';
import ProjectRecord from '../../src/components/page/ProjectRecord';
import SectionHead from '../../src/components/page/SectionHead';
import { container, section } from '../../src/components/page/styles';
import RollingNumber from '../../src/components/ui/RollingNumber';
import { clients } from '../../src/content/projects';

export const metadata = {
  title: 'Our work | Calaya Engineering',
  description: 'Projects Calaya has delivered for operators and contractors across the oil and gas industry.',
};

const highlights = [
  { src: '/assets/images/Useable_Images/image12.jpg', title: 'Pipeline integrity', text: 'Inspection and integrity support for critical production assets.', className: 'lg:col-span-7' },
  { src: '/assets/wellhead_maintenance/01bdc545-9a3f-4a00-9cfc-f91685bd523f.JPG', title: 'Wellhead maintenance', text: 'Field-led maintenance delivered around safe, controlled execution.', className: 'lg:col-span-5' },
  { src: '/assets/images/Useable_Images/image10.jpeg', title: 'Field construction', text: 'Disciplined teams delivering infrastructure in live operating environments.', className: 'lg:col-span-5' },
  { src: '/assets/heroes/offshore-energy-4k.jpg', title: 'Offshore production support', text: 'Specialist engineering capability for complex offshore operations.', className: 'lg:col-span-7' },
];

export default function ProjectsPage() {
  const total = clients.reduce((sum, client) => sum + client.projects.length, 0);
  return (
    <div className="bg-white text-ink">
      <PageHero label="Our work" title="Proof lives in the work." intro="Inspection, maintenance, construction and supply projects for operators and contractors across the oil and gas industry." />

      <section className={`${section} tone-white`}>
        <ul className={`${container} grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-12`}>
          {highlights.map((item) => (
            <li key={item.title} data-reveal className={item.className}>
              <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-card lg:aspect-auto lg:h-[480px]">
                <Image src={item.src} alt="" fill sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
              </span>
              <h2 className="mt-5 text-2xl leading-tight lg:text-[28px]">{item.title}</h2>
              <p className="mt-2 max-w-[480px] text-base leading-normal text-ink/70">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Project totals" className="bg-steel py-16 text-white md:py-24">
        <dl className={`${container} grid grid-cols-2 gap-6`}>
          {[[total, 'Projects on record'], [clients.length, 'Clients']].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end border-t border-white/30 pt-6">
              <dt className="mt-4 text-base text-white/85 lg:text-lg">{label}</dt>
              <dd className="text-[56px] font-medium tracking-[-.03em] md:text-[80px] lg:text-[104px]"><RollingNumber value={value} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${section} tone-mist`}>
        <div className={container}>
          <SectionHead title="Projects by client" text="Search the record, or choose a client to see the work we have done for them." />
          <ProjectRecord clients={clients} />
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
