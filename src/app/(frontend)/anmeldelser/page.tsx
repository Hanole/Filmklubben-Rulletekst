import { getPayload } from "payload";
import config from "@payload-config";
import Image from "next/image";
import Link from "next/link";
import { Dice } from "@/components/Dice";
import { Pagination } from "@/components/Pagination";

const PAGE_SIZE = 6;

type Props = {
  searchParams: Promise<{ side?: string }>;
};

export default async function ReviewsPage({ searchParams }: Props) {
  const { side } = await searchParams;
  const page = Math.max(1, Math.floor(Number(side)) || 1);
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "reviews",
    depth: 1,
    limit: PAGE_SIZE,
    page,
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
      <h1>Anmeldelser</h1>

      {result.docs.length > 0 ? (
        <>
          <ul className="review-list">
            {result.docs.map((review) => {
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
                      <div
                        className="review-card_rating"
                        role="img"
                        aria-label={`Terningkast ${review.rating} av 6`}
                      >
                        <Dice value={Number(review.rating)} size={32} />
                      </div>
                    </div>
                    <p className="review-card_film">{review.filmTitle}</p>
                    <p className="review-card_teaser">{review.teaser}</p>
                  </article>
                </li>
              );
            })}
          </ul>
          <Pagination
            currentPage={result.page ?? 1}
            totalPages={result.totalPages}
            basePath="/anmeldelser"
          />
        </>
      ) : (
        <p>Ingen anmeldelser ennå...</p>
      )}
    </main>
  );
}
