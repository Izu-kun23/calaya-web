import ContactForm from '../../src/components/page/ContactForm';
import { Emails, OfficeCards, Phones } from '../../src/components/page/Offices';
import PageHero from '../../src/components/page/PageHero';
import SectionHead from '../../src/components/page/SectionHead';
import { container, section } from '../../src/components/page/styles';
import { offices, socials } from '../../src/content/company';

export const metadata = {
  title: 'Contact | Calaya Engineering',
  description: 'Talk to Calaya Engineering about your next project. Offices in Nigeria, across Africa, and in Europe and Asia.',
};

const map = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.2!2d7.032328756053624!3d4.802818303115847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwNDgnMTAuMSJOIDfCsDAxJzU2LjQiRQ!5e0!3m2!1sen!2sng!4v1640995200000!5m2!1sen!2sng';
export default function ContactPage() {
  const [headquarters] = offices;
  return (
    <div className="bg-white text-ink">
      <PageHero label="Contact" title="Let’s collaborate." intro="We are open to working with leading oil and gas providers worldwide. Reach out to discuss how we can support your next project." />

      <section className={`${section} tone-white`}>
        <div className={`${container} grid gap-14 lg:grid-cols-12 lg:gap-12`}>
          <div className="lg:col-span-4">
            <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-1">
              <div className="border-t border-ink/15 py-7"><dt className="text-[15px] text-ink/70">Phone</dt><dd className="mt-2 text-xl font-medium tracking-[-.01em] lg:text-2xl"><Phones numbers={[headquarters.phones[1]]} /></dd></div>
              <div className="border-t border-ink/15 py-7"><dt className="text-[15px] text-ink/70">Email</dt><dd className="mt-2 text-lg font-medium tracking-[-.01em] lg:text-xl"><Emails addresses={headquarters.emails} /></dd><dd className="mt-2 text-base text-ink/70">We’ll respond within 24 hours.</dd></div>
              <div className="border-t border-ink/15 py-7"><dt className="text-[15px] text-ink/70">Office hours</dt><dd className="mt-2 text-lg font-medium lg:text-xl">Monday to Friday, 8:00 AM to 5:00 PM</dd><dd className="mt-2 text-base text-ink/70">Our phone line is open until 6:00 PM.</dd></div>
              <div className="border-t border-ink/15 py-7">
                <dt className="text-[15px] text-ink/70">Follow us</dt>
                <dd className="mt-3 flex gap-2">
                  {socials.map(([Icon, href, label]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-12 place-items-center rounded-full bg-card transition-colors hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"><Icon className="size-5" /></a>)}
                </dd>
              </div>
            </dl>
          </div>
          <div className="rounded-lg bg-card p-6 md:p-10 lg:col-span-8 lg:p-14">
            <h2 className="text-[28px] leading-tight lg:text-[42px]">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className={`${section} tone-mist`}>
        <div className={container}>
          <SectionHead title="Our offices" text="Local expertise and global standards, with consistent quality and service delivery wherever you are." />
          <div className="mt-12 md:mt-14"><OfficeCards /></div>
        </div>
      </section>

      <section className="band tone-white">
        <div className={container}>
          <SectionHead title="Visit our headquarters" text={headquarters.address} />
          <iframe src={map} title="Map of Calaya Engineering headquarters in Port Harcourt" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" className="mt-12 block h-[420px] w-full rounded-lg border-0 bg-steel-tint md:h-[560px]" />
        </div>
      </section>
    </div>
  );
}
