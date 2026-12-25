import Blocks, { blockTones } from '../../../src/components/page/Blocks';
import ContactBand from '../../../src/components/page/ContactBand';
import NewsRow from '../../../src/components/page/NewsRow';
import PageHero from '../../../src/components/page/PageHero';
import { container, section, sectionTitle } from '../../../src/components/page/styles';
import ArrowLink from '../../../src/components/ui/ArrowLink';
import { getArticle, news } from '../../../src/content/news';

export const dynamicParams = false;
export const generateStaticParams = () => news.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { title, summary } = getArticle((await params).slug);
  return { title: `${title} | Calaya Engineering`, description: summary };
}

export default async function ArticlePage({ params }) {
  const { slug, type, title, summary, image, video, partner, blocks } = getArticle((await params).slug);
  const tones = blockTones(blocks, 1);

  return (
    <div className="bg-white text-ink">
      <PageHero label={type} title={title} intro={summary} image={video ? null : image} wide={Boolean(video)}>
        {video && (
          <video controls playsInline preload="metadata" poster={image.src} className="aspect-video w-full rounded-lg bg-ink object-contain">
            <source src={video} type="video/mp4" />
          </video>
        )}
      </PageHero>
      <Blocks blocks={blocks} />
      {partner && (
        <div className={`${section} ${tones[blocks.length - 1]}`}><div className={`${container} -mt-12 md:-mt-16`}><ArrowLink href={`/partners/${partner}`}>More about this technology</ArrowLink></div></div>
      )}
      <section className={`${section} ${tones[blocks.length]}`}>
        <div className={container}><h2 data-lines className={sectionTitle}>More from Calaya</h2></div>
        <div className="mt-12"><NewsRow articles={news.filter((article) => article.slug !== slug)} /></div>
      </section>
      <ContactBand />
    </div>
  );
}
