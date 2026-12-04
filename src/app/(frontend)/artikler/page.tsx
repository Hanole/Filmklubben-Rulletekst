import { getPayload } from "payload";
import config from "@payload-config";
import Image from "next/image";
import Link from "next/link";

export default async function ArticlesPage() {
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "articles",
    depth: 1,
    limit: 50,
    sort: "-publishedAt",
    overrideAccess: false,
  });

  return (
    <main>
      <nav className="page-links">
        <Link className="back-link" href="/">
          Tilbake til forsiden
        </Link>
      </nav>
      <h1>Artikler</h1>

      {result.docs.length > 0 ? (
        <ul className="article-list">
          {result.docs.map((article) => {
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
      ) : (
        <p>Ingen artikler ennå...</p>
      )}
    </main>
  );
}