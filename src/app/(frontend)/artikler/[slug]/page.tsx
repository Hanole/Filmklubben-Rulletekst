import { getPayload } from "payload";
import config from "@payload-config";
import { notFound } from "next/navigation";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "articles",
    where: {
      slug: {
        equals: slug,
      },
    },
    depth: 1,
    limit: 1,
    overrideAccess: false,
  });

  const article = result.docs[0];

  if (!article) {
    notFound();
  }

  const image = article.mainImage;

  const authorRef = article.author;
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

  const avatar =
    author?.profileImage && typeof author.profileImage === "object"
      ? author.profileImage
      : null;

  const published = new Date(
    article.publishedAt ?? article.createdAt,
  ).toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main>
      <article className="article-page">
        <nav className="page-links">
          <Link className="back-link" href="/">
            Tilbake til forsiden
          </Link>
          <Link className="back-link" href="/artikler">
            Se flere artikler
          </Link>
        </nav>

        <header className="article-page_header">
          <p className="eyebrow">Artikkel</p>
          <h1>{article.title}</h1>
          {article.subtitle ? (
            <p className="article-page_subtitle">{article.subtitle}</p>
          ) : null}
        </header>

        <div className="article-page_byline">
          {avatar?.url ? (
            <Image
              className="article-page_avatar"
              src={avatar.url}
              alt={avatar.alt ?? ""}
              width={40}
              height={40}
            />
          ) : null}
          <div>
            {author?.name ? (
              <p className="article-page_author">Av {author.name}</p>
            ) : null}
            <p className="article-page_date">Publisert {published}</p>
          </div>
        </div>
        {image &&
        image !== null &&
        typeof image === "object" &&
        image.url &&
        image.width &&
        image.height ? (
          <Image
            className="article-page_image"
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        ) : null}

        <section className="article-page_content">
          <RichText data={article.content} />
        </section>
      </article>
    </main>
  );
}
