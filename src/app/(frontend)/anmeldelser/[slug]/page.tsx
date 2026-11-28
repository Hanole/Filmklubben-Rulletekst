import { getPayload } from "payload";
import config from '@payload-config';
import { notFound } from "next/navigation";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";

type Props = {
    params: Promise<{ slug: string }>;
};

export default async function ReviewPage({ params }: Props) {
    const { slug } = await params;
    const payload = await getPayload({ config });

    const result = await payload.find({
        collection: 'reviews',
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
            <article className="review-page">
                <h1>{review.title}</h1>
                <p>{review.filmTitle}</p>
                {author?.name ? <p>Av {author.name}</p> : null}
                {image && image !== null && typeof image === 'object' && image.url && image.width && image.height ? (
                    <Image src={image.url} alt={image.alt} width={image.width} height={image.height} />
                ) : null}
                <p>Terningkast: {review.rating}/6</p>

                <section>
                    <RichText data={review.content} />
                </section>
            </article>
        </main>
    )
}