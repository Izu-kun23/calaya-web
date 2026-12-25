import ContactBand from '../../src/components/page/ContactBand';
import Gallery from '../../src/components/page/Gallery';
import PageHero from '../../src/components/page/PageHero';
import { container, section, toneAt } from '../../src/components/page/styles';
import ArrowLink from '../../src/components/ui/ArrowLink';

export const metadata = {
  title: 'Certifications | Calaya Engineering',
  description: 'Calaya’s management system certificates, professional memberships and industry registrations.',
};

const certificate = (number, title, text) => ({ src: `/assets/certifications/certification${number}.jpg`, title, text, alt: `${title} certificate`, fit: 'contain' });

const groups = [
  {
    title: 'Management systems and audits',
    items: [
      certificate(1, 'ISO 9001:2015', 'Quality management system.'),
      certificate(2, 'ISO 45001:2018', 'Occupational health and safety management system.'),
      certificate(9, 'NDT audit, ASNT SNT-TC-1A', 'Providing non-destructive testing services.'),
      certificate(10, 'ABS Recognized Service Supplier', 'American Bureau of Shipping, for hull gauging.'),
    ],
  },
  {
    title: 'Memberships and registrations',
    items: [
      certificate(3, 'Nigerian Gas Association', 'Corporate member.'),
      certificate(4, 'Nigerian Society of Engineers', 'Firm member.'),
      certificate(5, 'COREN', 'Council for the Regulation of Engineering in Nigeria, practising licence.'),
      certificate(6, 'International Well Control Forum', 'Associate member.'),
      certificate(7, 'Dun & Bradstreet', 'D-U-N-S registered.'),
      certificate(11, 'India Africa Trade Council', 'Gold member.'),
    ],
  },
];

export default function CertificationsPage() {
  return (
    <div className="bg-white text-ink">
      <PageHero label="Certifications" title="Recognized standards behind every scope." intro="A portfolio of international certifications and memberships that covers quality, safety and technical excellence." />
      {groups.map((group, index) => (
        <section key={group.title} className={`${section} ${toneAt(index)}`}>
          <div className={container}>
            <h2 className="text-[28px] leading-tight lg:text-[34px]">{group.title}</h2>
            <div className="mt-10"><Gallery items={group.items} /></div>
          </div>
        </section>
      ))}
      <section className={`${section} tone-white`}>
        <div className={`${container} grid gap-6 md:grid-cols-2`}>
          {[['Quality policy', '/policies/quality', 'How we keep our services consistent and improving.'], ['Health and safety policy', '/policies/ohs', 'How we keep a safe and healthy working environment.']].map(([title, href, text]) => (
            <div key={href} data-reveal className="flex flex-col items-start justify-between gap-12 rounded-lg bg-steel-tint p-6 md:p-10">
              <div><h2 className="text-[28px] leading-tight">{title}</h2><p className="mt-3 text-base leading-relaxed text-ink/70 lg:text-lg">{text}</p></div>
              <ArrowLink href={href}>Read the policy</ArrowLink>
            </div>
          ))}
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
