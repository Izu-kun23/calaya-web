import Image from 'next/image';
import Link from 'next/link';
import { container, zoom } from './styles';

// One horizontal line of articles. Narrow screens scroll it sideways.
export default function NewsRow({ articles }) {
  return (
    <div className={`${container} max-lg:max-w-none max-lg:px-0`}>
      <ul className="swipe-row flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scroll-padding-inline:1.25rem] md:px-10 md:[scroll-padding-inline:2.5rem] lg:overflow-visible lg:px-0 lg:pb-0">
        {articles.map((article) => (
          <li key={article.slug} data-reveal className="w-[78vw] max-w-[340px] shrink-0 snap-start md:w-[40vw] lg:w-auto lg:max-w-none lg:flex-1 lg:basis-0">
            <Link href={`/news/${article.slug}`} className="group block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-paper">
                <Image src={(article.cardImage || article.image).src} alt="" fill sizes="(min-width: 1024px) 24vw, 340px" className={`object-cover ${zoom}`} />
                <span className="absolute left-4 top-4 bg-white px-3 text-[13px] font-medium uppercase leading-7">{article.type}</span>
              </span>
              <h3 className="mt-5 text-xl leading-snug lg:text-[22px]">{article.title}</h3>
              <p className="mt-2 text-base leading-normal text-ink/70">{article.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
