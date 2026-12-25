import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const styles = 'group inline-flex min-h-11 items-center gap-3 border-b border-current text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-transparent';

export function ArrowLabel({ children }) {
  return (
    <>
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
}

export default function ArrowLink({ href, children, className = '' }) {
  return <Link href={href} className={`${styles} ${className}`}><ArrowLabel>{children}</ArrowLabel></Link>;
}
