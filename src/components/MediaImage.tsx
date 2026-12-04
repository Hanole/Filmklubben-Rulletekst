import Image from "next/image";
import type { Media } from "@/payload-types";

type Props = {
    media: number | Media | null | undefined;
    className?: string;
    width?: number;
    height?: number;
}

export function MediaImage({ media, className, width, height }: Props) {
    if (!media || typeof media !== "object") {
        return null;
    }

    if (!media.url || !media.width || !media.height) {
        return null;
    }

    return (
        <Image className={className} src={media.url} alt={media.alt} width={width ?? media.width} height={height ?? media.height} />
    )
}