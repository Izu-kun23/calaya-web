import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { partnerLabel } from '../../content/partners';
import { zoom } from './styles';

// Calaya's own services and equipment carry the Calaya logo.
const calaya = { src: '/assets/images/calaya_logo_1.png', width: 586, height: 161 };

// Wide logos get more width and square ones less, so they all look about the same size.
const logoWidth = ({ width, height }) => Math.min(240, Math.round(Math.sqrt((14000 * width) / height)));

export default function PartnerCard({ partner, className = '' }) {
  const logo = partner.logo || calaya;
  return (
    <Link href={`/partners/${partner.slug}`} className={`group flex flex-col overflow-hidden rounded-lg border border-ink/10 bg-card transition-colors duration-500 hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${className}`}>
      <span className="flex h-48 items-center justify-center border-b border-ink/10 bg-white px-6" style={{ background: logo.background }}>
        <Image src={logo.src} alt="" width={logo.width} height={logo.height} sizes="240px" style={{ width: logoWidth(logo) }} className={`h-auto max-w-full ${zoom}`} />
      </span>
      <span className="flex flex-1 flex-col p-6">
        <span className="text-[15px] text-ink/70">{partner.type}</span>
        <span className="mt-2 flex items-start justify-between gap-4">
          <span className="text-[22px] font-medium leading-tight tracking-[-.02em]">{partnerLabel(partner)}</span>
          <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
        <span className="mt-3 text-base leading-normal text-ink/70">{partner.summary}</span>
      </span>
    </Link>
  );
}
