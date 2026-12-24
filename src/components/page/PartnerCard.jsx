import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { partnerLabel } from '../../content/partners';
import Picture from './Picture';
import { zoom } from './styles';

export default function PartnerCard({ partner, className = '' }) {
  const image = partner.cardImage || partner.image;
  return (
    <Link href={`/partners/${partner.slug}`} className={`group flex flex-col rounded-lg bg-paper transition-colors duration-500 hover:bg-steel-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${className}`}>
      <Picture src={image.src} fit={image.fit} sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw" className={`aspect-[3/2] rounded-b-none ${image.fit === 'contain' ? '!bg-white' : ''}`} imageClassName={zoom} />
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
