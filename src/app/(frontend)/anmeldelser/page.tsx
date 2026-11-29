import { getPayload } from "payload";
import config from "@payload-config";
import Image from "next/image";
import Link from "next/link";


export default async function ReviewsPage() {
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "reviews",
    depth: 1,
    limit: 50,
    sort: "-createdAt",
    overrideAccess: false,
  });

  return (
    <main>
      <h1>Anmeldelser</h1>

      {result.docs.length > 0 ? (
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
                  <h3>
                    <Link href={`/anmeldelser/${review.slug}`}>
                      {review.title}
                    </Link>
                  </h3>
                  <p>{review.filmTitle}</p>
                  <p>Terningkast: {review.rating}/6</p>
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>Ingen anmeldelser ennå...</p>
      )}
    </main>
  );
}