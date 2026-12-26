"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { copy } from "@/lib/copy";
import TiltPhotoFrame from "./TiltPhotoFrame";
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
  layoutId?: string;
  enableTilt?: boolean;
};

export default function Gallery({
  photos,
  layoutId,
  enableTilt = false,
}: GalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  if (photos.length === 0) return null;

  function scrollToSlide(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(photos.length - 1, index));
    setActiveIndex(clamped);
    track.scrollTo({
      left: clamped * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIndex = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIndex !== activeIndex) {
      setActiveIndex(Math.max(0, Math.min(photos.length - 1, nextIndex)));
    }
  }

  const mainFrame = (
    <div className="relative overflow-hidden rounded-xl border border-gold/30 bg-surface shadow-[var(--shadow-tray)]">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, index) => {
          const isSharedPhoto = Boolean(layoutId && index === 0);
          return (
            <button
              key={`${photo.previewSrc}-${index}`}
              type="button"
              aria-label={copy.gallery.openZoomAria(index, photo.alt)}
              aria-haspopup="dialog"
              className="aspect-square min-h-11 w-full shrink-0 snap-start snap-always bg-ivory-muted/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
              onClick={() => setOpenIndex(index)}
            >
              {isSharedPhoto ? (
                <motion.div
                  layoutId={layoutId}
                  transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  className="h-full w-full"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- Load the supplied preview URL directly without altering the photo. */}
                  <img
                    src={photo.previewSrc}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="jewellery-photo h-full w-full object-contain"
                  />
                </motion.div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element -- Load the supplied preview URL directly without altering the photo.
                <img
                  src={photo.previewSrc}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  className="jewellery-photo h-full w-full object-contain"
                />
              )}
            </button>
          );
        })}
      </div>

      {photos.length > 1 && (
        <div className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-plum/80 px-2.5 py-1 text-xs font-medium text-ivory tabular-nums">
          {copy.gallery.angleLabel(activeIndex, photos.length)}
        </div>
      )}
    </div>
  );

  return (
    <section aria-label={copy.gallery.sectionAria} className="w-full">
      {enableTilt ? <TiltPhotoFrame>{mainFrame}</TiltPhotoFrame> : mainFrame}

      {photos.length > 1 && (
        <div
          className="mt-3 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={copy.gallery.sectionAria}
        >
          {photos.map((photo, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${photo.previewSrc}-thumb-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={copy.gallery.angleButtonAria(index)}
                onClick={() => scrollToSlide(index)}
                className={`flex h-11 w-11 items-center justify-center rounded-lg border p-0.5 transition-colors ${
                  isActive
                    ? "border-gold bg-surface ring-1 ring-gold"
                    : "border-border bg-ivory-muted/60 opacity-75 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- Reuse already-loaded preview URL as thumbnail. */}
                <img
                  src={photo.previewSrc}
                  alt=""
                  width={40}
                  height={40}
                  decoding="async"
                  draggable={false}
                  className="jewellery-photo h-full w-full rounded-[6px] object-contain"
                />
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-2 text-center text-xs text-ink-muted">
        {copy.detail.zoomHint}
      </p>
      {enableTilt && !prefersReducedMotion && (
        <p className="mt-1 text-center text-[11px] text-ink-muted">
          {copy.detail.tiltHint}
        </p>
      )}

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
