import Image from "next/image";
import Link from "next/link";
import type { Event as EventDoc } from "@/payload-types";

type Props = {
  event: EventDoc;
};

const dateFormat = new Intl.DateTimeFormat("nb-NO", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Europe/Oslo",
});

export function EventBanner({ event }: Props) {
  const image = event.mainImage;

  return (
    <section className="featured-event">
      {image &&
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
      <div className="featured-event_content">
        <p className="eyebrow">Neste filmkveld</p>
        <h2>{event.title}</h2>
        {event.teaser ? <p>{event.teaser}</p> : null}
        <p className="featured-event_meta">
          {dateFormat.format(new Date(event.startsAt))} - {event.location}
        </p>
        <Link className="button-link" href={`/filmkvelder/${event.slug}`}>
          Les mer om filmkvelden
        </Link>
      </div>
    </section>
  );
}
