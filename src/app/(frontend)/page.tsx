import { getPayload } from "payload";
import config from "@payload-config";
import Image from "next/image";
import Link from "next/link";
import { Dice } from "@/components/Dice";

export default async function HomePage() {
  const payload = await getPayload({ config });

  const home = await payload.findGlobal({
    slug: "home",
    depth: 2,
    overrideAccess: false,
  });

  const featuredEvent = home.featuredEvent;

  const mainImage =
    featuredEvent && typeof featuredEvent === "object"
      ? featuredEvent.mainImage
      : null;

  return (
    <main>
      {featuredEvent && typeof featuredEvent === "object" ? (
        <section className="featured-event">
          {mainImage &&
          typeof mainImage === "object" &&
          mainImage.url &&
          mainImage.width &&
          mainImage.height ? (
            <Image
              src={mainImage.url}
              alt={mainImage.alt}
              width={mainImage.width}
              height={mainImage.height}
            />
          ) : null}
          <div className="featured-event_content">
            <p className="eyebrow">Neste filmkveld</p>
            <h2>{featuredEvent.title}</h2>
            <p>{featuredEvent.location}</p>
            <Link
              className="button-link"
              href={`/filmkvelder/${featuredEvent.slug}`}
            >
              Les mer om filmkvelden
            </Link>
          </div>
        </section>
      ) : (
        <p>Ingen filmkvelder for tiden...</p>
      )}



      {home.layout?.map((block) => {

        // Anmeldelser
        if (block.blockType === "selectedReviews") {
          return (
            <section className="content-section" key={block.id}>
              <div className="content-section_header">
                <h2>
                  <Link href="/anmeldelser">{block.heading}</Link>
                </h2>
                <Link className="content-section_more" href="/anmeldelser">
                  Se flere anmeldelser
                </Link>
              </div>
              <ul className="review-list">
                {block.reviews.map((review) => {
                  if (typeof review !== "object" || review === null) {
                    return null;
                  }
                  const image = review.mainImage;

                  return (
                    <li key={review.id}>
                      <article className="review-card">
                        {image &&
                        image !== null &&
                        typeof image === "object" &&
                        image.url &&
                        image.width &&
                        image.height ? (
                          <Image
                            src={image.url}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                          />
                        ) : null}
                        <div className="review-card_header">
                          <h3>
                            <Link href={`/anmeldelser/${review.slug}`}>
                              {review.title}
                            </Link>
                          </h3>
                          <div className="review-card_rating">
                            <Dice value={Number(review.rating)} size={24} />
                          </div>
                        </div>
                        <p className="review-card_film">{review.filmTitle}</p>
                        <p className="review-card_teaser">{review.teaser}</p>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        }


        // Artikler
        if (block.blockType === "selectedArticles") {
          return (
            <section className="content-section" key={block.id}>
              <div className="content-section_header">
                <h2>
                  <Link href="/artikler">{block.heading}</Link>
                </h2>
                <Link className="content-section_more" href="/artikler">
                  Se flere artikler
                </Link>
              </div>
              <ul className="article-list">
                {block.articles.map((article) => {
                  if (typeof article !== "object" || article === null) {
                    return null;
                  }

                  const image = article.mainImage;
                  return (
                    <li key={article.id}>
                      <article className="article-card">
                        {image &&
                        image !== null &&
                        typeof image === "object" &&
                        image.url &&
                        image.width &&
                        image.height ? (
                          <Image
                            src={image.url}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                          />
                        ) : null}
                        <div className="article-card_content">
                          <h3>
                            <Link href={`/artikler/${article.slug}`}>
                              {article.title}
                            </Link>
                          </h3>
                          {article.subtitle ? <p>{article.subtitle}</p> : null}
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        }

        return null;
      })}
    </main>
  );
}
