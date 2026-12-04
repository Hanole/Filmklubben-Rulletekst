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
})

export function EventCard({ event }: Props) {
    const image = event.mainImage;

    return (
        <article className="event-card">
            {image && typeof image === 'object' && image.url && image.width && image.height ? (
                <Image src={image.url} alt={image.alt} width={image.width} height={image.height} />
            ): null}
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
    )
}