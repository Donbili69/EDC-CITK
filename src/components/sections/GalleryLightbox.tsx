"use client";

import { useEffect, useState } from "react";
import type { GalleryMedia } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { MediaImage } from "@/components/ui/MediaImage";
import { Modal } from "@/components/ui/Modal";

interface GalleryLightboxProps {
  media: GalleryMedia[];
}

function nextPhotoIndex(current: number | null, direction: number, total: number): number | null {
  if (current === null || total === 0) return current;
  return (current + direction + total) % total;
}

export function GalleryLightbox({ media }: GalleryLightboxProps) {
  const photos = media.filter((item) => item.type === "photo");
  const videos = media.filter((item) => item.type === "video");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? undefined : photos[activeIndex];

  const movePhoto = (direction: number) => {
    setActiveIndex((current) => nextPhotoIndex(current, direction, photos.length));
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((current) => nextPhotoIndex(current, -1, photos.length));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((current) => nextPhotoIndex(current, 1, photos.length));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, photos.length]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View photo ${index + 1} of ${photos.length}: ${photo.alt}`}
              className="block min-h-11 w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
            >
              <MediaImage
                src={photo.src}
                alt={photo.alt}
                aspect="4/3"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              />
              {photo.caption && (
                <span className="mt-2 block text-left text-micro">{photo.caption}</span>
              )}
            </button>
          </li>
        ))}
        {videos.map((video) => (
          <li key={video.id} className="border border-line p-4">
            <p className="text-small font-medium">{video.alt}</p>
            {video.src.startsWith("https://") ? (
              <a
                href={video.src}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4"
              >
                Open video
              </a>
            ) : (
              <p className="mt-3 text-micro text-ink-600">Placeholder: video link not supplied.</p>
            )}
          </li>
        ))}
      </ul>

      <Modal
        open={activeIndex !== null}
        onClose={() => setActiveIndex(null)}
        title={activeIndex === null ? undefined : `Photo ${activeIndex + 1} of ${photos.length}`}
      >
        {activePhoto && activeIndex !== null && (
          <figure>
            <MediaImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              aspect="16/9"
              sizes="(min-width: 768px) 640px, 100vw"
            />
            {activePhoto.caption && (
              <figcaption className="mt-3 text-small text-ink-600">
                {activePhoto.caption}
              </figcaption>
            )}
            <p className="mt-3 text-micro text-ink-600" aria-live="polite">
              {activeIndex + 1} / {photos.length}
            </p>
            <div className="mt-4 flex flex-wrap justify-between gap-3">
              <Button variant="secondary" onClick={() => movePhoto(-1)}>
                Previous photo
              </Button>
              <Button variant="secondary" onClick={() => movePhoto(1)}>
                Next photo
              </Button>
            </div>
          </figure>
        )}
      </Modal>
    </>
  );
}
