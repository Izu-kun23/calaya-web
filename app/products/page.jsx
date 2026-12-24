import ContactBand from '../../src/components/page/ContactBand';
import PageHero from '../../src/components/page/PageHero';
import PartnerCard from '../../src/components/page/PartnerCard';
import ProductFilter from '../../src/components/page/ProductFilter';
import { collections, partners, workTypes } from '../../src/content/partners';

export const metadata = {
  title: 'Products & partners | Calaya Engineering',
  description: 'The technologies and partners Calaya works with across inspection, well services, valves, coatings, measurement and safety.',
};

export default function ProductsPage() {
  const placed = new Set(collections.flatMap(({ slugs }) => slugs));
  const listed = partners.filter((partner) => !partner.unlisted);
  const groups = [
    ...collections,
    { title: 'More partners', text: 'Specialist companies whose equipment and services complete the range.', slugs: listed.filter(({ slug }) => !placed.has(slug)).map(({ slug }) => slug) },
  ];
  return (
    <div className="bg-white text-ink">
      <PageHero label="Products & partners" title="The technology behind the work." intro="High-quality products and trusted partnerships, chosen to meet the demanding requirements of the oil and gas industry." />
      <ProductFilter types={workTypes} groups={groups} items={listed.map((partner) => ({ slug: partner.slug, type: partner.type, card: <PartnerCard partner={partner} className="w-full" /> }))} />
      <ContactBand title="Not sure which one fits?" text="Tell us about the asset and the problem. We will suggest the right technology and the team to run it." />
    </div>
  );
}
