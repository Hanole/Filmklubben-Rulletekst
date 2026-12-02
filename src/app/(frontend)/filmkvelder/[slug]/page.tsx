import { getPayload } from "payload";
import config from "@payload-config";
import { notFound } from "next/navigation";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { RegistrationForm } from "./RegistrationForm";
import Link from "next/link";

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
  const start = new Date(event.startsAt);
  const dateText = new Intl.DateTimeFormat("nb-NO", {
    dateStyle: "long",
    timeZone: "Europe/Oslo",
  }).format(start);
  const timeText = new Intl.DateTimeFormat("nb-NO", {
    timeStyle: "short",
    timeZone: "Europe/Oslo",
  }).format(start);

  return (
    <main>
      <article className="event-page">
        <Link className="back-link" href="/">
          Tilbake til forsiden
        </Link>

        <header className="event-page_header">
          <p className="eyebrow">Filmkveld</p>
          <h1>{event.title}</h1>
          {event.teaser ? (
            <p className="event-page_teaser">{event.teaser}</p>
          ) : null}
        </header>

        {image &&
        image !== null &&
        typeof image === "object" &&
        image.url &&
        image.width &&
        image.height ? (
          <Image
            className="event-page_image"
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
          />
        ) : null}

        <div className="event-page_layout">
          <div>
            <section>
              <h2 className="eyebrow">Praktisk informasjon</h2>
              <dl className="event-info">
                <div>
                  <dt>Dato</dt>
                  <dd>{dateText}</dd>
                </div>
                <div>
                  <dt>Tid</dt>
                  <dd>{timeText}</dd>
                </div>
                <div>
                  <dt>Sted</dt>
                  <dd>{event.location}</dd>
                </div>
                {event.ageLimit ? (
                  <div>
                    <dt>Aldersgrense</dt>
                    <dd>
                      {event.ageLimit === "0"
                        ? "Tillatt for alle"
                        : `${event.ageLimit} år`}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </section>

            <section className="event-page_about">
              <h2>Om filmkvelden</h2>
              <RichText data={event.content} />
            </section>
          </div>

          <aside className="registration-box">
            <p className="eyebrow">Påmelding</p>
            <h2>Meld deg på</h2>
            <p className="registration-box_event">{event.title}</p>
            <RegistrationForm eventId={event.id} />
          </aside>
        </div>
      </article>
    </main>
  );
}
