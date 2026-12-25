import SectionLabel from '../ui/SectionLabel';
import Picture from './Picture';
import { container } from './styles';

// Opening of an inner page: large headline, short introduction, then an optional wide photo (or wide children, such as a video).
export default function PageHero({ label, title, intro, image, wide = false, children }) {
  return (
    <section className={`pb-20 pt-32 md:pb-28 md:pt-44 ${image || wide ? 'tone-white hero-split' : 'tone-sky'}`}>
      <div className={container}>
        <div className="hero-fade"><SectionLabel>{label}</SectionLabel></div>
        <div className="mt-5 grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-end">
          <h1 className="text-[clamp(2.5rem,10.5vw,3.5rem)] leading-[1.08] lg:col-span-7 lg:text-[72px]">
            <span className="hero-line"><span style={{ '--delay': '.1s' }}>{title}</span></span>
          </h1>
          <div className="hero-fade lg:col-span-5 lg:pb-3" style={{ '--delay': '.35s' }}>
            <p className="max-w-[520px] text-lg leading-relaxed text-ink/70 lg:ml-auto lg:text-xl">{intro}</p>
          </div>
        </div>
        {children && <div className="hero-fade mt-10" style={{ '--delay': '.45s' }}>{children}</div>}
        {image && (
          <div className="hero-fade mt-12 md:mt-16" style={{ '--delay': '.5s' }}>
            <Picture src={image.src} alt={image.alt} position={image.position} priority sizes="(min-width: 1440px) 1360px, 100vw" className="aspect-[4/3] md:aspect-[21/9]" />
          </div>
        )}
      </div>
    </section>
  );
}
