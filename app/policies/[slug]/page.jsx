import ContactBand from '../../../src/components/page/ContactBand';
import PageHero from '../../../src/components/page/PageHero';
import { body, container, section, statement } from '../../../src/components/page/styles';
import ArrowLink from '../../../src/components/ui/ArrowLink';
import SectionLabel from '../../../src/components/ui/SectionLabel';
import { getPolicy, policies } from '../../../src/content/policies';

export const dynamicParams = false;
export const generateStaticParams = () => policies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { title, intro } = getPolicy((await params).slug);
  return { title: `${title} | Calaya Engineering`, description: intro };
}

export default async function PolicyPage({ params }) {
  const { title, intro, image, standard, commitments, closing, scope, other } = getPolicy((await params).slug);

  return (
    <div className="bg-white text-ink">
      <PageHero label="Policies" title={title} intro={intro} image={image} />

      <section className={section}>
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
            <h2 data-lines className={`max-w-[480px] ${statement}`}>Calaya Engineering Services Limited is committed to:</h2>
            <div className="mt-6"><SectionLabel>{standard}</SectionLabel></div>
          </div>
          <ul className="grid gap-4 lg:col-span-7">
            {commitments.map(([heading, text]) => (
              <li key={heading} data-reveal className="rounded-lg bg-paper p-6 md:p-10">
                <h3 className="text-[26px] leading-tight lg:text-[30px]">{heading}</h3>
                <p className={`mt-4 max-w-[600px] ${body}`}>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <div className="grid gap-8 rounded-lg bg-steel p-6 text-white md:p-12 lg:grid-cols-12 lg:p-16">
            <h2 className={`lg:col-span-5 ${statement}`}>{closing[0]}</h2>
            <p className="max-w-[640px] text-lg leading-relaxed text-white/85 lg:col-span-7 lg:text-xl">{closing[1]}</p>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
          <div className="lg:col-span-5">
            <h2 data-lines className={statement}>What the policy covers</h2>
            <p className={`mt-5 max-w-[420px] ${body}`}>Calaya is a Nigerian organization and a leading provider of engineering services to the oil and gas industry.</p>
            <ArrowLink href={other[1]} className="mt-8">{other[0]}</ArrowLink>
          </div>
          <dl className="grid content-start sm:grid-cols-2 sm:gap-x-10 lg:col-span-7">
            {scope.map(([term, detail]) => (
              <div key={term} className="border-t border-ink/15 py-6"><dt className="text-xl font-medium leading-snug tracking-[-.01em]">{term}</dt><dd className="mt-2 text-base leading-normal text-ink/70">{detail}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
