import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import RollLabel from './RollLabel';

const tones = {
  brand: 'bg-brand text-white hover:bg-brand-dark focus-visible:ring-brand',
  ink: 'bg-ink text-white focus-visible:ring-ink',
};

export default function PillButton({ href, children, tone = 'ink', className = '' }) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-14 items-center gap-6 rounded-full py-1 pl-6 pr-1 text-[15px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${tones[tone]} ${className}`}
    >
      <RollLabel>{children}</RollLabel>
      <span aria-hidden="true" className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-ink">
        <ArrowUpRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-8 group-hover:translate-x-8" />
        <ArrowUpRight className="absolute size-4 -translate-x-8 translate-y-8 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </Link>
  );
}
