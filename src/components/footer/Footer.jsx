import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const links = [
  ['Our work', '/projects'], ['Services', '/services/inspection'], ['Products & partners', '/products'],
  ['About us', '/about'], ['Certifications', '/certifications'], ['Contact', '/contact'],
];

const socials = [
  [Linkedin, 'https://www.linkedin.com/company/calaya-engineering-services-limited/', 'LinkedIn'],
  [Twitter, 'https://x.com/calayaeng2005', 'X'],
  [Instagram, 'https://www.instagram.com/calaya_ltd/', 'Instagram'],
  [Facebook, 'https://www.facebook.com/Calayaengineeringservices', 'Facebook'],
];

const link = 'inline-flex min-h-11 items-center text-[15px] text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white';

export default function Footer() {
  return (
    <footer className="bg-ink px-5 pb-8 text-white md:px-10">
      <div className="mx-auto max-w-[1360px] border-t border-white/15 pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image src="/assets/images/calaya_logo_wc.png" alt="Calaya Engineering" width={586} height={161} sizes="160px" className="h-11 w-auto" />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-white/80">Integrated engineering, inspection, construction and field services for the energy industry.</p>
            <a href="mailto:info@calayaengineering.com" className={`${link} mt-3 underline decoration-white/40 underline-offset-4`}>info@calayaengineering.com</a>
          </div>
          <nav className="lg:col-span-3" aria-label="Footer navigation">
            <p className="text-lg font-medium">Pages</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6">
              {links.map(([label, href]) => <li key={href}><Link href={href} className={link}>{label}</Link></li>)}
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <p className="text-lg font-medium">Social</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {socials.map(([Icon, href, label]) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className={`${link} gap-2.5`}><Icon aria-hidden="true" className="size-4" />{label}</a></li>)}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <p className="text-lg font-medium">Nigeria office</p>
            <address className="mt-5 text-[15px] not-italic leading-relaxed text-white/70">Plot 194B, 23 Fiddil Avenue, Off Ordinance Road, Trans-Amadi, Port Harcourt, Rivers State.</address>
          </div>
        </div>
        <p className="mt-16 text-sm text-white/60">© {new Date().getFullYear()} Calaya Engineering Services Limited.</p>
      </div>
    </footer>
  );
}
