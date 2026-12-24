import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ClipboardCheck, Construction, Drill, Newspaper, PackageCheck, ScanSearch, ShieldCheck, Workflow, Wrench } from 'lucide-react';
import ArrowLink, { ArrowLabel } from '../src/components/ui/ArrowLink';
import PillButton from '../src/components/ui/PillButton';
import RollingNumber from '../src/components/ui/RollingNumber';
import SectionLabel from '../src/components/ui/SectionLabel';

const heroLogos = [
  { src: '/assets/clients/total_logo.png', alt: 'TotalEnergies', width: 1200, height: 874, className: 'h-11' },
  { src: '/assets/clients/Dangote_Group_Logo.svg.png', alt: 'Dangote', width: 1200, height: 755, className: 'h-11' },
  { src: '/assets/clients/Tenaris_Logo.png', alt: 'Tenaris', width: 2560, height: 623, className: 'h-7' },
];

const fieldPhotos = [
  { src: '/assets/images/Useable_Images/image5.jpg', alt: 'Calaya engineer inspecting field equipment', className: 'lg:left-[4%] lg:top-[13%] lg:w-[15vw]', ratio: 'aspect-[4/5]' },
  { src: '/assets/heroes/offshore-energy-4k.jpg', alt: 'Offshore production facility at sea', className: 'lg:right-[4%] lg:top-[16%] lg:w-[17vw]', ratio: 'aspect-[4/5] lg:aspect-[4/3]' },
  { src: '/assets/wellhead_maintenance/01bdc545-9a3f-4a00-9cfc-f91685bd523f.JPG', alt: 'Wellhead maintenance work in progress', className: 'lg:bottom-[9%] lg:left-[9%] lg:w-[16vw]', ratio: 'aspect-[4/5] lg:aspect-[4/3]' },
  { src: '/calaya_image.png', alt: 'Calaya technician working on a pipe flange', className: 'lg:bottom-[7%] lg:right-[8%] lg:w-[14vw]', ratio: 'aspect-[4/5]' },
];

const clientLogos = [
  ['/assets/clients/total_logo.png', 'TotalEnergies'], ['/assets/clients/chevron_logo.jpg', 'Chevron'],
  ['/assets/clients/Shell_nigeria.png', 'Shell Nigeria'], ['/assets/clients/naoc_logo.jpg', 'NAOC'],
  ['/assets/clients/nlng.png', 'NLNG'], ['/assets/clients/saipem.png', 'Saipem'],
  ['/assets/clients/Dangote_Group_Logo.svg.png', 'Dangote'], ['/assets/clients/Tenaris_Logo.png', 'Tenaris'],
];

const projects = [
  { title: 'Pipeline integrity', summary: 'Inspection and integrity support for critical production assets.', tags: ['Inspection', 'Asset integrity'], image: '/assets/images/Useable_Images/image12.jpg', offset: 'lg:top-[96px]' },
  { title: 'Wellhead maintenance', summary: 'Field-led maintenance delivered around safe, controlled execution.', tags: ['Well services', 'Maintenance'], image: '/assets/wellhead_maintenance/01bdc545-9a3f-4a00-9cfc-f91685bd523f.JPG', offset: 'lg:top-[116px]' },
  { title: 'Offshore production support', summary: 'Specialist engineering capability for complex offshore operations.', tags: ['Offshore', 'Technical support'], image: '/assets/heroes/offshore-energy-4k.jpg', offset: 'lg:top-[136px]' },
  { title: 'Field construction', summary: 'Disciplined teams delivering infrastructure in live operating environments.', tags: ['Construction', 'Execution'], image: '/assets/images/Useable_Images/image10.jpeg', offset: 'lg:top-[156px]' },
];

const services = [
  { title: 'Well services', text: 'Completion, intervention and maintenance support for producing assets.', href: '/services/well-services', icon: Drill, tint: 'bg-brand-tint' },
  { title: 'Inspection services', text: 'Manual and advanced NDT programs built around asset integrity.', href: '/services/inspection', icon: ScanSearch, tint: 'bg-steel-tint' },
  { title: 'Pipeline construction', text: 'Fabrication, installation, hot tapping and delivery-line construction.', href: '/services/pipeline-construction', icon: Construction, tint: 'bg-brand-tint' },
  { title: 'Corrosion management', text: 'Monitoring, cathodic protection, survey and targeted repair services.', href: '/services/corrosion-management', icon: ShieldCheck, tint: 'bg-steel-tint' },
  { title: 'Facilities management', text: 'Operational maintenance for critical onshore and offshore facilities.', href: '/services/facilities-management', icon: Wrench, tint: 'bg-steel-tint' },
  { title: 'Procurement', text: 'Strategic sourcing and supply-chain support for demanding operations.', href: '/services/procurement', icon: PackageCheck, tint: 'bg-brand-tint' },
];

const steps = [
  { title: 'Understand', text: 'We clarify the operating need, site conditions, constraints and success measures before defining the scope.', tags: ['Site review', 'Risk context', 'Technical scope'], icon: ScanSearch, tint: 'bg-steel-tint' },
  { title: 'Engineer', text: 'We assemble the right specialists, methods and controls around the realities of the asset.', tags: ['Method planning', 'Team selection', 'HSE controls'], icon: Workflow, tint: 'bg-brand-tint' },
  { title: 'Deliver', text: 'We execute in the field, verify the result and leave a clear technical record for the next decision.', tags: ['Field execution', 'Quality assurance', 'Reporting'], icon: ClipboardCheck, tint: 'bg-steel-tint' },
];

const latestNews = [
  {
    type: 'Company news',
    title: 'Distinguished Visitors at Africa Energy Week',
    summary: 'Conversations with industry leaders around new energy-sector opportunities and collaboration.',
    image: '/assets/heroes/africa-energy-week-1-4k.jpg',
    href: '/news/africa-energy-week-2024',
  },
  {
    type: 'Company news',
    title: 'Welcoming Nigeria’s Petroleum Ministers',
    summary: 'A forward-looking exchange on Nigeria’s energy future, local content and sector collaboration.',
    image: '/assets/heroes/nigerian-ministers-2-4k.jpg',
    href: '/news/nigerian-ministers-visit',
  },
  {
    type: 'Technology',
    title: 'Sound Wave Inspection System',
    summary: 'A next-generation solution designed to accelerate tube inspections across materials and geometries.',
    image: '/assets/heroes/sound-wave-system-4k.jpg',
    href: '/news/sound-wave-inspection-system',
  },
  {
    type: 'Project update',
    title: 'Venus Pipeline Inspection',
    summary: 'A closer look at pipeline inspection technology and its field application for integrity assurance.',
    image: '/assets/heroes/inspection-4k.jpg',
    href: '/news/venus-pipeline-inspection',
  },
];

const figures = [
  { value: 20, suffix: '+', label: 'Years established' },
  { value: 9, suffix: '+', label: 'Countries reached' },
  { value: 100, suffix: '%', label: 'Delivery commitment' },
  { value: 2, label: 'ISO management systems' },
];

const container = 'mx-auto w-full max-w-[1440px] px-5 md:px-10';
const sectionTitle = 'text-[34px] leading-[1.12] md:text-[44px] lg:text-[56px] lg:leading-[1.07]';
const statement = 'text-[28px] leading-[1.2] md:text-[36px] lg:text-[42px]';

function IconTile({ icon: Icon, tint }) {
  return <span aria-hidden="true" className={`grid size-14 shrink-0 place-items-center rounded-lg text-ink ${tint}`}><Icon className="size-6" strokeWidth={1.75} /></span>;
}

export default function HomePage() {
  return (
    <div className="home-page bg-white text-ink">
      <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink text-white">
        <Image src="/assets/images/banner_images/banner_img.jpg" alt="Offshore rig in harbour at dusk" fill priority sizes="100vw" className="hero-photo -z-20 object-cover object-[45%_60%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,17,34,.82),rgba(8,17,34,.45)_55%,rgba(8,17,34,.25)),linear-gradient(0deg,rgba(8,17,34,.7),transparent_45%)]" />
        <div className={`${container} flex flex-1 flex-col justify-between gap-16 pb-8 pt-36 md:pb-10 md:pt-[clamp(9rem,25vh,15rem)]`}>
          <div>
            <h1 className="text-[clamp(2.4rem,10.2vw,3.5rem)] leading-[1.14] lg:text-[72px] lg:leading-[1.24]">
              <span className="hero-line"><span style={{ '--delay': '.15s' }}>Built for the field.</span></span>
              <span className="hero-line"><span style={{ '--delay': '.27s' }}><i aria-hidden="true" className="hero-dash hidden md:block" />Proven under pressure.</span></span>
            </h1>
            <div className="hero-fade mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ '--delay': '.6s' }}>
              <PillButton href="/projects" tone="brand">Explore our work</PillButton>
              <ArrowLink href="#capabilities">Our capabilities</ArrowLink>
            </div>
          </div>
          <div className="hero-fade grid gap-8 md:grid-cols-2 md:items-end" style={{ '--delay': '.8s' }}>
            <div>
              <p className="max-w-[440px] text-base leading-normal text-white/90">Calaya delivers engineering, inspection, construction and field services for energy infrastructure across Africa and beyond.</p>
              <a href="#at-a-glance" className="mt-4 hidden min-h-11 items-center gap-3 text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:inline-flex"><ArrowDown aria-hidden="true" className="size-5 motion-safe:animate-bounce" />Scroll down</a>
            </div>
            <div className="md:justify-self-end">
              <p className="text-base text-white/90 lg:text-lg">Trusted in demanding operating environments</p>
              <ul className="mt-5 flex items-center gap-8 lg:gap-12">
                {heroLogos.map(({ className, ...logo }) => <li key={logo.src}><Image {...logo} alt={logo.alt} sizes="160px" className={`w-auto brightness-0 invert ${className}`} /></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="at-a-glance" data-scatter className="relative lg:h-[240vh] lg:motion-reduce:h-auto">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:min-h-[720px] lg:items-center lg:overflow-hidden">
          <div className={`${container} py-24 text-center lg:py-0`}>
            <div className="mx-auto max-w-[760px]">
              <SectionLabel>Calaya at a glance</SectionLabel>
              <h2 data-lines className={`mt-5 ${statement}`}>One engineering partner from technical review to controlled field execution.</h2>
              <p data-reveal className="mx-auto mt-6 max-w-[600px] text-base leading-relaxed text-ink/70 lg:text-lg">Since 2005, our multidisciplinary teams have helped operators maintain integrity, extend asset life and complete complex scopes safely. We combine local field knowledge with international technologies and standards.</p>
              <div data-reveal className="mt-9"><PillButton href="/about">About Calaya</PillButton></div>
            </div>
            <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-0 lg:block">
              {fieldPhotos.map(({ src, alt, className, ratio }) => (
                <div key={src} data-scatter-item className={`relative overflow-hidden rounded-lg lg:absolute ${ratio} ${className}`}>
                  <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden pb-24 pt-4 md:pb-32">
        <div className={`${container} text-center`}>
          <SectionLabel>Our clients</SectionLabel>
          <h2 data-lines className={`mx-auto mt-5 max-w-[900px] ${sectionTitle}`}>Chosen by teams responsible for critical assets.</h2>
        </div>
        <div className="mt-14 overflow-hidden">
          <div className="marquee-track flex w-max items-center motion-reduce:flex-wrap">
            {[...clientLogos, ...clientLogos].map(([src, alt], index) => (
              <div key={`${alt}-${index}`} aria-hidden={index >= clientLogos.length || undefined} className={`relative mx-8 h-20 w-36 shrink-0 md:mx-12 md:w-40 ${index >= clientLogos.length ? 'motion-reduce:hidden' : ''}`}>
                <Image src={src} alt={index < clientLogos.length ? alt : ''} fill sizes="160px" className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className={container}>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[720px]">
              <SectionLabel>Selected work</SectionLabel>
              <h2 data-lines className={`mt-5 ${sectionTitle}`}>Proof lives in the work.</h2>
              <p data-reveal className="mt-5 max-w-[560px] text-base leading-relaxed text-ink/70 lg:text-lg">A sample of the inspection, maintenance, construction and production-support capability our teams bring to site.</p>
            </div>
            <PillButton href="/projects" className="self-start md:self-auto">All work</PillButton>
          </div>
          <div className="mt-14 grid gap-5">
            {projects.map((project) => (
              <Link key={project.title} href="/projects" className={`group grid overflow-hidden rounded-lg bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 lg:sticky lg:h-[min(640px,calc(100vh-200px))] lg:min-h-[460px] lg:grid-cols-[1.15fr_1fr] ${project.offset}`}>
                <div className="order-2 flex flex-col justify-between gap-10 p-6 md:p-10 lg:order-1 lg:p-14">
                  <div className="max-w-[480px]">
                    <h3 className="text-[28px] leading-tight lg:text-[34px]">{project.title}</h3>
                    <p className="mt-4 text-base leading-relaxed text-ink/70">{project.summary}</p>
                    <div className="mt-8 border-t border-ink/15 pt-6">
                      <p className="text-[15px] text-ink/70">Services:</p>
                      <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-lg font-medium">
                        {project.tags.map((tag) => <li key={tag} className="flex items-center gap-2.5"><span aria-hidden="true" className="size-2.5 rounded-full border-2 border-brand" />{tag}</li>)}
                      </ul>
                    </div>
                  </div>
                  <span className="inline-flex min-h-11 items-center gap-3 self-start border-b border-ink text-[15px] font-medium"><ArrowLabel>See our work</ArrowLabel></span>
                </div>
                <div className="relative order-1 aspect-[4/3] overflow-hidden lg:order-2 lg:aspect-auto">
                  <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-10 pb-24 md:pb-36">
        <div className={container}>
          <div className="text-center">
            <SectionLabel>What we do</SectionLabel>
            <h2 data-lines className={`mx-auto mt-5 max-w-[800px] ${sectionTitle}`}>Specialist capability across the asset lifecycle.</h2>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Link key={service.title} href={service.href} data-reveal className={`group relative flex min-h-[300px] flex-col justify-between gap-12 overflow-hidden rounded-lg bg-paper p-6 transition-colors duration-500 hover:bg-steel-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${index === 0 ? 'lg:row-span-2' : ''} ${index === services.length - 1 ? 'lg:col-span-2' : ''}`}>
                <div className="flex items-start justify-between">
                  <IconTile icon={service.icon} tint={service.tint} />
                  <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                {index === 0 && (
                  <div className="relative hidden flex-1 overflow-hidden rounded-md lg:block">
                    <Image src="/assets/heroes/well-services-4k.jpg" alt="" fill sizes="25vw" className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
                  </div>
                )}
                <div>
                  <h3 className="text-2xl leading-tight">{service.title}</h3>
                  <p className="mt-3 max-w-[420px] text-base leading-normal text-ink/70">{service.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <SectionLabel>How we work</SectionLabel>
            <h2 data-lines className={`mt-5 ${sectionTitle}`}>Clarity before activity.</h2>
          </div>
          <ol className="grid gap-4 lg:col-span-7">
            {steps.map((step) => (
              <li key={step.title} data-reveal className="rounded-lg bg-paper p-6 md:p-10">
                <IconTile icon={step.icon} tint={step.tint} />
                <h3 className="mt-12 text-[28px] leading-tight lg:text-[34px]">{step.title}</h3>
                <p className="mt-4 max-w-[560px] text-base leading-relaxed text-ink/70 lg:text-lg">{step.text}</p>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/15 pt-6 text-base font-medium">
                  {step.tags.map((tag) => <li key={tag} className="flex items-center gap-2.5"><span aria-hidden="true" className="size-2.5 rounded-full border-2 border-brand" />{tag}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className={`${container} grid gap-6 lg:grid-cols-3`}>
          <div data-reveal className="rounded-lg bg-paper p-6 md:p-8 lg:sticky lg:top-28 lg:self-start">
            <IconTile icon={Newspaper} tint="bg-steel-tint" />
            <SectionLabel className="mt-14 bg-steel-tint text-ink">Latest from Calaya</SectionLabel>
            <h2 className={`mt-5 ${statement}`}>Stay updated with our latest news</h2>
            <p className="mt-4 text-base leading-relaxed text-ink/70">Discover our recent achievements, project updates, and industry insights.</p>
          </div>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:col-span-2">
            {latestNews.map((item) => (
              <Link key={item.href} href={item.href} data-reveal className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4">
                <span className="relative block aspect-[7/5] overflow-hidden rounded-lg bg-paper">
                  <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
                  <span className="absolute right-4 top-4 bg-white px-3 text-[13px] font-medium uppercase leading-7">{item.type}</span>
                </span>
                <h3 className="mt-5 text-xl leading-snug lg:text-[22px]">{item.title}</h3>
                <p className="mt-2 text-base leading-normal text-ink/70">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Calaya in figures" className="bg-steel py-20 text-white md:py-28">
        <dl className={`${container} grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4`}>
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse justify-end border-t border-white/30 pt-6">
              <dt className="mt-4 text-base text-white/85 lg:text-lg">{figure.label}</dt>
              <dd className="text-[56px] font-medium tracking-[-.03em] md:text-[80px] lg:text-[104px]"><RollingNumber value={figure.value} suffix={figure.suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ink py-20 text-white md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/assets/heroes/technical-manpower-4k.jpg" alt="Calaya field crew working on a wellhead" fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionLabel>Bring us the operational challenge</SectionLabel>
            <h2 data-lines className="mt-5 text-[40px] leading-[1.1] md:text-[56px] lg:text-[72px] lg:leading-[1.11]">Let’s put the right team on it.</h2>
            <PillButton href="/contact" tone="brand" className="mt-10">Start a conversation</PillButton>
          </div>
        </div>
      </section>
    </div>
  );
}
