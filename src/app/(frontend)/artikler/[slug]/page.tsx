import { getPayload } from "payload";
import config from '@payload-config';
import { notFound } from "next/navigation";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";

type Props = {
    params: Promise<{slug: string }>;
}

export default async function ArticlePage({params}: Props) {
    const { slug } = await params;
    const payload = await getPayload({ config });

    const result = await payload.find({
        collection: 'articles',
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
    const authorId = authorRef && typeof authorRef === 'object' ? authorRef.id : authorRef;

    const author = authorId ? await payload.findByID({
        collection: 'users',
        id: authorId,
        depth: 0,
        select: { name: true },
        overrideAccess: true,
    })
    : null;

    return (
        <main>
            <article className="article-page">
                <h1>{article.title}</h1>
                {article.subtitle ? <p>{article.subtitle}</p> : null}
                {author?.name ? <p>Av {author.name}</p> : null}
                {image && image !== null && typeof image === 'object' && image.url && image.width && image.height ? (
                    <Image src={image.url} alt={image.alt} width={image.width} height={image.height} />
                ) : null}

                <section>
                    <RichText data={article.content} />
                </section>
            </article>
        </main>
    )
}