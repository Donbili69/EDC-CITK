import Image from "next/image";

type AspectRatio = "16/9" | "4/3" | "1/1" | "3/4";

interface MediaImageProps {
  src?: string;
  alt: string;
  aspect: AspectRatio;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

const aspectRatios: Record<AspectRatio, string> = {
  "16/9": "16 / 9",
  "4/3": "4 / 3",
  "1/1": "1 / 1",
  "3/4": "3 / 4",
};

export function MediaImage({
  src,
  alt,
  aspect,
  priority = false,
  sizes,
  className = "",
}: MediaImageProps) {
  const wrapperClassName = `relative block w-full overflow-hidden ${className}`;

  if (!src || !src.startsWith("/") || src.startsWith("//")) {
    return (
      <div
        className={`${wrapperClassName} flex items-center justify-center bg-paper-dim text-small text-ink-400`}
        style={{ aspectRatio: aspectRatios[aspect] }}
        role={alt === "" ? undefined : "img"}
        aria-label={alt === "" ? undefined : alt}
        aria-hidden={alt === "" ? true : undefined}
      >
        Photo
      </div>
    );
  }

  return (
    <div className={wrapperClassName} style={{ aspectRatio: aspectRatios[aspect] }}>
      {/* Absolute media URLs need the host added to images.remotePatterns in next.config.js once the backend media host is known. */}
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes ?? "100vw"}
        className="object-cover"
      />
    </div>
  );
}
