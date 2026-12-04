import { getPayload } from "payload";
import config from "@payload-config";
import { notFound } from "next/navigation";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { Dice } from "@/components/Dice";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "reviews",
    where: {
      slug: {
        equals: slug,
      },
    },
    depth: 1,
    limit: 1,
    overrideAccess: false,
  });

  const review = result.docs[0];

  if (!review) {
    notFound();
  }

  const image = review.mainImage;

  const authorRef = review.author;
  const authorId =
    authorRef && typeof authorRef === "object" ? authorRef.id : authorRef;

  const author = authorId
    ? await payload.findByID({
        collection: "users",
        id: authorId,
        depth: 1,
        select: { name: true, profileImage: true },
        overrideAccess: true,
      })
    : null;

  const published = new Date(review.publishedAt).toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const rating = Number(review.rating);

  const avatar =
    author?.profileImage && typeof author.profileImage === "object"
      ? author.profileImage
      : null;

  return (
    <main>
      <article className="review-page">
        <nav className="page-links">
          <Link className="back-link" href="/">
            Tilbake til forsiden
          </Link>
          <Link className="back-link" href="/anmeldelser">
            Se flere anmeldelser
          </Link>
        </nav>

        <header className="review-page_header">
          <p className="eyebrow">Anmeldelse</p>
          <h1>{review.title}</h1>
          <p className="review-page_teaser">{review.teaser}</p>
        </header>
        <div className="review-page_byline">
          {avatar?.url ? (
            <Image
              className="review-page_avatar"
              src={avatar.url}
              alt={avatar.alt ?? ""}
              width={40}
              height={40}
            />
          ) : null}
          <div>
            {author?.name ? (
              <p className="review-page_author">Av {author.name}</p>
            ) : null}

            <p className="review-page_date">Publisert {published}</p>
          </div>
        </div>

        {image &&
        image !== null &&
        typeof image === "object" &&
        image.url &&
        image.width &&
        image.height ? (
          <Image
            className="review-page_image"
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        ) : null}

        <div className="review-page_layout">
          <section className="review-page_content">
            <RichText data={review.content} />
          </section>

          <aside className="fact-box" aria-label="Om filmen">
            <h2 className="fact-box_title">Om filmen</h2>

            <div className="fact-box_rating">
              <Dice value={rating} size={32} />
              <div>
                <p className="fact-box_label">Terningkast</p>
                <p className="fact-box_value">{rating} av 6</p>
              </div>
            </div>

            <dl>
              <div className="fact-box_row">
                <dt>Filmtittel</dt>
                <dd>{review.filmTitle}</dd>
              </div>
              <div className="fact-box_row">
                <dt>Regissør</dt>
                <dd>{review.director}</dd>
              </div>
              <div className="fact-box_row">
                <dt>Lengde</dt>
                <dd>{review.runtime} minutter</dd>
              </div>
              <div className="fact-box_row">
                <dt>Aldersgrense</dt>
                <dd>
                  {review.ageLimit === "0"
                    ? "Tillatt for alle"
                    : `${review.ageLimit} år`}
                </dd>
              </div>
              <div className="fact-box_row">
                <dt>Hovedroller</dt>
                <dd>{review.cast?.map((c) => c.actor).join(", ")}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </article>
    </main>
  );
}
