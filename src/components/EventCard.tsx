import { MediaImage } from "./MediaImage";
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

export function EventCard({ event }: Props) {
  return (
    <article className="event-card">
      <MediaImage media={event.mainImage} />
      <h3>
        <Link href={`/filmkvelder/${event.slug}`}>{event.title}</Link>
      </h3>
      <p className="event-card_meta">
        {dateFormat.format(new Date(event.startsAt))} - {event.location}
      </p>
      {event.teaser ? (
        <p className="event-card_teaser">{event.teaser}</p>
      ) : null}
    </article>
  );
}
