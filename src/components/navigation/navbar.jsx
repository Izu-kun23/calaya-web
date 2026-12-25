'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import RollLabel from '../ui/RollLabel';

const services = [
  ['Well services', '/services/well-services'], ['Corrosion management', '/services/corrosion-management'],
  ['Inspection services', '/services/inspection'], ['Pipeline construction', '/services/pipeline-construction'],
  ['Technical manpower', '/services/technical-manpower'], ['Facilities management', '/services/facilities-management'],
  ['Civil engineering', '/services/civil-engineering'], ['Procurement services', '/services/procurement'],
];

const company = [
  ['About Us', 'Learn about our company history and mission', '/about'],
  ['Our Certifications', 'View our industry certifications and standards', '/certifications'],
  ['OHS policy', 'Our occupational health and safety commitments', '/policies/ohs'],
  ['Quality policy', 'How we manage and assure quality', '/policies/quality'],
];

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:ring-offset-transparent';

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menu, setMenu] = useState(null);
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => { setDrawerOpen(false); setMenu(null); setHidden(false); }, [pathname]);

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setAtTop(current < 40);
      if (Math.abs(current - previous) < 6) return;
      const goingDown = current > previous && current > 160;
      setHidden(goingDown);
      if (goingDown) setMenu(null);
      previous = current;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return undefined;
    const onPointerDown = (event) => { if (!header.current?.contains(event.target)) setMenu(null); };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      header.current?.querySelector(`[aria-controls="${menu}-menu"]`)?.focus();
      setMenu(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown); };
  }, [menu]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    document.documentElement.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (event) => { if (event.key === 'Escape') { setDrawerOpen(false); menuButton.current?.focus(); } };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.documentElement.style.overflow = ''; document.removeEventListener('keydown', onKeyDown); };
  }, [drawerOpen]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));
  const active = {
    services: isActive('/services'),
    products: isActive('/products') || isActive('/partners'),
    company: company.some(([, , href]) => isActive(href)),
  };
  const clear = atTop && !menu;
  const overHero = pathname === '/' && clear;
  const linkClass = (current) => `group relative inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:bg-brand after:transition-transform after:duration-300 ${current ? 'after:scale-x-100' : 'after:scale-x-0'} ${focusRing}`;

  const topLink = (label, href, current = isActive(href)) => (
    <Link href={href} className={linkClass(current)} aria-current={current ? 'page' : undefined}><RollLabel>{label}</RollLabel></Link>
  );
  const topButton = (label, id) => (
    <button type="button" className={linkClass(active[id])} onClick={() => setMenu(menu === id ? null : id)} aria-expanded={menu === id} aria-controls={`${id}-menu`}>
      <RollLabel>{label}</RollLabel><ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${menu === id ? 'rotate-180' : ''}`} />
    </button>
  );
  const drawerLink = (label, href, current = isActive(href)) => (
    <Link key={href} href={href} aria-current={current ? 'page' : undefined} className={`flex min-h-14 items-center border-b border-white/15 text-[28px] font-medium tracking-[-.02em] ${current ? 'text-white' : 'text-white/80'} ${focusRing}`}>
      {label}{current && <span aria-hidden="true" className="ml-3 size-2 rounded-full bg-brand" />}
    </Link>
  );
  const drawerSubLink = (label, href) => (
    <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={`flex min-h-11 items-center text-base ${isActive(href) ? 'text-white underline decoration-brand decoration-2 underline-offset-4' : 'text-white/75'} ${focusRing}`}>{label}</Link>
  );

  return (
    <>
      <header
        ref={header}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] focus-within:translate-y-0 ${hidden && !drawerOpen ? '-translate-y-full' : 'translate-y-0'} ${clear ? 'bg-transparent' : 'bg-white'} ${overHero ? 'text-white' : 'text-ink'}`}
      >
        <nav className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-10" aria-label="Primary navigation">
          <Link href="/" className={`relative block shrink-0 rounded-sm ${focusRing}`} aria-label="Calaya Engineering home">
            <Image src="/assets/images/calaya_logo_1.png" alt="" width={586} height={161} priority sizes="146px" className={`h-9 w-auto transition-opacity duration-300 lg:h-10 ${overHero ? 'opacity-0' : 'opacity-100'}`} />
            <Image src="/assets/images/calaya_logo_wc.png" alt="" width={586} height={161} priority sizes="146px" className={`absolute inset-0 h-9 w-auto transition-opacity duration-300 lg:h-10 ${overHero ? 'opacity-100' : 'opacity-0'}`} />
          </Link>

          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {topLink('Home', '/')}
            {topLink('Our work', '/projects')}
            {topButton('Services', 'services')}
            {topLink('Products & partners', '/products', active.products)}
            {topButton('Who We Are', 'company')}
            {topLink('Contact', '/contact')}
          </div>

          <Link href="/contact" className="group hidden h-11 items-center rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 lg:inline-flex"><RollLabel>Start a project</RollLabel></Link>
          <button type="button" ref={menuButton} className={`-mr-2 grid size-11 place-items-center lg:hidden ${focusRing}`} onClick={() => setDrawerOpen(true)} aria-label="Open navigation" aria-expanded={drawerOpen}><Menu className="size-7" /></button>
        </nav>

        {menu === 'services' && (
          <div id="services-menu" className="hero-fade absolute inset-x-0 top-full hidden border-t border-ink/10 bg-white pb-10 pt-8 lg:block">
            <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_2fr] gap-10 px-10">
              <p className="max-w-[14ch] text-[32px] font-medium leading-[1.15] tracking-[-.02em]">Built for complex field operations.</p>
              <div className="grid grid-cols-2 gap-2">
                {services.map(([label, href]) => (
                  <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={`group flex min-h-14 items-center justify-between rounded-lg px-5 text-base font-medium transition-colors ${focusRing} ${isActive(href) ? 'bg-steel-tint' : 'bg-card hover:bg-steel-tint'}`}>
                    {label}<ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
        {menu === 'company' && (
          <div id="company-menu" className="hero-fade absolute inset-x-0 top-full hidden border-t border-ink/10 bg-white pb-10 pt-8 lg:block">
            <div className="mx-auto grid max-w-[1440px] grid-cols-4 gap-2 px-10">
              {company.map(([label, text, href]) => (
                <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={`group rounded-lg p-6 transition-colors ${focusRing} ${isActive(href) ? 'bg-steel-tint' : 'bg-card hover:bg-steel-tint'}`}>
                  <span className="flex items-center justify-between text-xl font-medium tracking-[-.01em]">{label}<ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                  <span className="mt-10 block text-[15px] leading-normal text-ink/70">{text}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <div role="dialog" aria-modal="true" aria-label="Navigation" data-lenis-prevent className={`fixed inset-0 z-[60] flex flex-col bg-ink px-5 pb-5 text-white transition-[opacity,transform,visibility] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden ${drawerOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-4 opacity-0'}`}>
        <div className="flex h-20 shrink-0 items-center justify-between">
          <Image src="/assets/images/calaya_logo_wc.png" alt="Calaya Engineering" width={586} height={161} sizes="146px" className="h-9 w-auto" />
          <button type="button" ref={closeButton} onClick={() => { setDrawerOpen(false); menuButton.current?.focus(); }} className={`-mr-2 grid size-11 place-items-center ${focusRing}`} aria-label="Close navigation"><X className="size-7" /></button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain pb-8">
          {drawerLink('Home', '/')}
          {drawerLink('Our work', '/projects')}
          {drawerLink('Products & partners', '/products', active.products)}
          {drawerLink('Contact', '/contact')}
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div><p className="mb-1 text-sm text-white/60">Services</p>{services.map(([label, href]) => drawerSubLink(label, href))}</div>
            <div><p className="mb-1 text-sm text-white/60">Who We Are</p>{company.map(([label, , href]) => drawerSubLink(label, href))}</div>
          </div>
        </div>
        <Link href="/contact" className="flex h-14 shrink-0 items-center justify-between rounded-full bg-brand px-6 text-base font-medium">Start a project <ArrowUpRight aria-hidden="true" className="size-5" /></Link>
      </div>
    </>
  );
}
