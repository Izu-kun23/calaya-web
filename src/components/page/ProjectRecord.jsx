'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Search } from 'lucide-react';

const PREVIEW = 6;
const field = 'h-14 w-full rounded-lg border border-ink/20 bg-white text-base outline-none transition-colors focus:border-ink focus:ring-1 focus:ring-ink';

export default function ProjectRecord({ clients }) {
  const [query, setQuery] = useState('');
  const [client, setClient] = useState('');
  const [expanded, setExpanded] = useState({});
  const term = query.trim().toLowerCase();

  const groups = useMemo(() => clients
    .filter((group) => !client || group.name === client)
    .map((group) => ({
      ...group,
      projects: !term || group.name.toLowerCase().includes(term) ? group.projects : group.projects.filter((project) => project.toLowerCase().includes(term)),
    }))
    .filter((group) => group.projects.length > 0), [clients, client, term]);
  const count = groups.reduce((sum, group) => sum + group.projects.length, 0);

  return (
    <>
      <div className="mt-12 grid gap-4 md:grid-cols-[1fr_320px]">
        <label className="relative block">
          <span className="sr-only">Search projects</span>
          <Search aria-hidden="true" className="absolute left-5 top-1/2 size-5 -translate-y-1/2 text-ink/60" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or clients" className={`${field} pl-14 pr-5`} />
        </label>
        <label className="relative block">
          <span className="sr-only">Client</span>
          <select value={client} onChange={(event) => setClient(event.target.value)} className={`${field} appearance-none pl-5 pr-12`}>
            <option value="">All clients</option>
            {clients.map(({ name }) => <option key={name} value={name}>{name}</option>)}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2" />
        </label>
      </div>
      <p aria-live="polite" className="mt-5 text-[15px] text-ink/70">{count === 1 ? '1 project' : `${count} projects`}</p>

      <div className="mt-10 border-b border-ink/15">
        {groups.map((group) => {
          const open = expanded[group.name] || Boolean(term);
          const shown = open ? group.projects : group.projects.slice(0, PREVIEW);
          const hidden = group.projects.length - PREVIEW;
          return (
            <section key={group.name} className="grid gap-6 border-t border-ink/15 py-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex items-center gap-5 self-start lg:sticky lg:top-28 lg:col-span-5">
                {group.logo && <span className="relative block h-16 w-24 shrink-0 rounded-lg bg-white"><Image src={group.logo} alt="" fill sizes="96px" className="object-contain p-2" /></span>}
                <div>
                  <h3 className="text-2xl leading-tight lg:text-[28px]">{group.name}</h3>
                  <p className="mt-1 text-[15px] text-ink/70">{group.projects.length === 1 ? '1 project' : `${group.projects.length} projects`}</p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <ul>
                  {shown.map((project, index) => <li key={index} className="border-t border-ink/10 py-4 text-lg leading-snug first:border-0 first:pt-0 lg:first:pt-2">{project}</li>)}
                </ul>
                {!term && hidden > 0 && (
                  <button type="button" aria-expanded={open} onClick={() => setExpanded((current) => ({ ...current, [group.name]: !open }))} className="mt-3 inline-flex min-h-11 items-center gap-2 border-b border-ink text-[15px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4">
                    {open ? 'Show fewer' : `Show ${hidden} more`}<ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>
            </section>
          );
        })}
        {groups.length === 0 && <p className="border-t border-ink/15 py-16 text-xl">No projects match that search. Try another word, or choose all clients.</p>}
      </div>
    </>
  );
}
