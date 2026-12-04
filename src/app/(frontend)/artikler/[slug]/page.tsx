import { getPayload } from "payload";
import config from "@payload-config";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";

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
          <MediaImage
            className="article-page_avatar"
            media={author?.profileImage}
            width={40}
            height={40}
          />
          <div>
            {author?.name ? (
              <p className="article-page_author">Av {author.name}</p>
            ) : null}
            <p className="article-page_date">Publisert {published}</p>
          </div>
        </div>
        <MediaImage className="article-page_image" media={article.mainImage} />

        <section className="article-page_content">
          <RichText data={article.content} />
        </section>
      </article>
    </main>
  );
}
