"use client";

import { useState } from "react";
import ZoomViewer from "./ZoomViewer";

export type GalleryPhoto = {
  previewSrc: string;
  fullSrc: string;
  alt: string;
  width: number;
  height: number;
};

type GalleryProps = {
  photos: readonly GalleryPhoto[];
};

export default function Gallery({ photos }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (photos.length === 0) return null;

  return (
    <section aria-label="Product ki photos">
      <div className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
        {photos.map((photo, index) => (
          <button
            key={`${photo.previewSrc}-${index}`}
            type="button"
            aria-label={`Photo ${index + 1} zoom karein: ${photo.alt}`}
            aria-haspopup="dialog"
            className="aspect-square min-h-11 w-full shrink-0 snap-start snap-always focus-visible:outline focus-visible:-outline-offset-2"
            onClick={() => setOpenIndex(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Load the supplied preview URL directly. */}
            <img
              src={photo.previewSrc}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="h-full w-full object-contain"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <ZoomViewer
          photos={photos}
          initialIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
