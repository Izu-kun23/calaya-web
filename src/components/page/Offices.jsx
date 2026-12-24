import Image from 'next/image';
import { offices } from '../../content/company';

const link = '[overflow-wrap:anywhere] underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2';
const tel = (number) => `tel:${number.replace(/[^\d+]/g, '')}`;

export function Phones({ numbers }) {
  return numbers.map((number) => <a key={number} href={tel(number)} className={`${link} block w-fit py-1`}>{number}</a>);
}

export function Emails({ addresses }) {
  return addresses.map((address) => <a key={address} href={`mailto:${address}`} className={`${link} block w-fit max-w-full py-1`}>{address}</a>);
}

// flagFit keeps the part of the flag that identifies it inside the circle.
function Flag({ office, className }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full border border-ink/10 bg-white ${className}`}>
      <Image src={office.flag} alt="" fill sizes="192px" className={office.flagFit || 'object-cover'} />
    </span>
  );
}

// Moving strip of round flags. The country name shows on hover, tap or keyboard focus.
export function FlagStrip() {
  return (
    <div className="overflow-hidden pb-14 pt-2">
      <ul aria-label="Countries we work from" className="marquee-track flex w-max motion-reduce:gap-y-12" style={{ animationDuration: '60s' }}>
        {[0, 1, 2, 3].flatMap((copy) => offices.map((office) => (
          <li key={`${office.country}-${copy}`} aria-hidden={copy > 0 || undefined} className={`mx-5 shrink-0 md:mx-8 ${copy > 0 ? 'motion-reduce:hidden' : ''}`}>
            <span role="img" aria-label={office.country} tabIndex={copy > 0 ? -1 : 0} className="group relative block cursor-default rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4">
              <Flag office={office} className="size-20 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 group-focus:scale-105 md:size-24" />
              <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 text-[15px] font-medium leading-8 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100">{office.country}</span>
            </span>
          </li>
        )))}
      </ul>
    </div>
  );
}

export function OfficeCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {offices.map((office) => (
        <li key={office.country} data-reveal className="flex min-w-0 flex-col rounded-lg bg-paper p-6 lg:p-8">
          <div className="flex items-center gap-5">
            <Flag office={office} className="size-16" />
            <div><h3 className="text-2xl leading-tight">{office.country}</h3><p className="mt-1 text-[15px] text-ink/70">{office.role}</p></div>
          </div>
          <address className="mt-8 flex flex-1 flex-col text-base not-italic leading-relaxed text-ink/80">
            <p>{office.address}</p>
            <div className="mt-6 border-t border-ink/15 pt-4"><Phones numbers={office.phones} />{office.fax && <p className="py-1">Fax: {office.fax}</p>}</div>
            <div className="mt-2 text-[15px]"><Emails addresses={office.emails} /></div>
          </address>
        </li>
      ))}
    </ul>
  );
}
