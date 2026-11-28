import { getPayload } from "payload";
import config from "@payload-config";
import { notFound } from "next/navigation";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const payload = await getPayload({ config });

  const result = await payload.find({
    collection: "events",
    where: {
      slug: {
        equals: slug,
      },
    },
    depth: 1,
    limit: 1,
    overrideAccess: false,
  });

  const event = result.docs[0];

  if (!event) {
    notFound();
  }

  const image = event.mainImage;
  const startsAt = new Intl.DateTimeFormat("nb-NO", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/Oslo",
  }).format(new Date(event.startsAt));

  return (
    <main>
      <article className="event-page">
        <h1>{event.title}</h1>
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
        <p>{startsAt}</p>
        <p>Sted: {event.location}</p>

        <section>
          <h2>Om filmkvelden</h2>
          <RichText data={event.content} />
        </section>
      </article>
    </main>
  );
}
