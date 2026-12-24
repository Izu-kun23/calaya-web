import PillButton from '../ui/PillButton';
import SectionLabel from '../ui/SectionLabel';
import { container } from './styles';

export default function ContactBand({ title = 'Let’s put the right team on it.', text = 'Tell us about the asset, the site and the result you need. We will come back with the people and the method.' }) {
  return (
    <section className="bg-ink py-20 text-white md:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:items-end`}>
        <div className="lg:col-span-8">
          <SectionLabel>Start a project</SectionLabel>
          <h2 data-lines className="mt-5 max-w-[820px] text-[40px] leading-[1.1] md:text-[56px] lg:text-[72px]">{title}</h2>
        </div>
        <div className="lg:col-span-4">
          <p data-reveal className="max-w-[420px] text-base leading-relaxed text-white/75 lg:text-lg">{text}</p>
          <PillButton href="/contact" tone="brand" className="mt-8">Start a conversation</PillButton>
        </div>
      </div>
    </section>
  );
}
