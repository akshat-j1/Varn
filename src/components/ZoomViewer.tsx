"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  TransformComponent,
  TransformWrapper,
  type ReactZoomPanPinchContentRef,
} from "react-zoom-pan-pinch";
import { copy } from "@/lib/copy";
import type { GalleryPhoto } from "./Gallery";

type ZoomViewerProps = {
  photos: readonly GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
};

const buttonClass =
  "min-h-11 min-w-11 rounded-md border border-ivory/35 bg-plum-soft/80 px-3 text-sm font-medium text-ivory transition-colors hover:bg-maroon/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-40 disabled:hover:bg-plum-soft/80";

export default function ZoomViewer({ photos, initialIndex, onClose }: ZoomViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const transformRef = useRef<ReactZoomPanPinchContentRef>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const touchZoomAt = useRef(-Infinity);
  const [index, setIndex] = useState(
    Math.max(0, Math.min(photos.length - 1, initialIndex)),
  );
  const [isZoomed, setIsZoomed] = useState(false);
  const photo = photos[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  if (!photo) return null;

  function movePhoto(direction: -1 | 1) {
    setIsZoomed(false);
    setIndex((current) =>
      Math.max(0, Math.min(photos.length - 1, current + direction)),
    );
  }

  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    const scale = transformRef.current?.state.scale ?? 1;
    swipeStart.current =
      event.touches.length === 1 && scale <= 1.01
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  }

  function endSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    const scale = transformRef.current?.state.scale ?? 1;
    if (!start || event.touches.length || scale > 1.01) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      movePhoto(dx < 0 ? 1 : -1);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={copy.zoom.dialogAria}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden overscroll-contain bg-plum text-ivory backdrop:bg-plum/95"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          movePhoto(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]">
        <header className="flex items-center justify-between gap-2 border-b border-ivory/15 px-3 py-2.5">
          <p className="text-xs text-ivory/75">{copy.zoom.hint}</p>
          <button autoFocus type="button" className={buttonClass} onClick={onClose}>
            {copy.zoom.close}
          </button>
        </header>

        <div
          className="min-h-0 touch-none overflow-hidden bg-plum"
          onTouchStartCapture={startSwipe}
          onTouchEndCapture={endSwipe}
          onTouchCancelCapture={() => {
            swipeStart.current = null;
          }}
          onDoubleClickCapture={(event) => {
            // Some browsers emit a mouse double-click after a handled double-tap.
            if (performance.now() - touchZoomAt.current < 500) {
              event.stopPropagation();
            }
          }}
        >
          <TransformWrapper
            key={index}
            ref={transformRef}
            initialScale={1}
            minScale={1}
            maxScale={4}
            wheel={{ disabled: true }}
            doubleClick={{ mode: "toggle", step: 1, animationTime: 0 }}
            onZoomStart={(_, event) => {
              if (event.type === "touchstart") touchZoomAt.current = performance.now();
            }}
            onTransform={(_, state) => {
              setIsZoomed(state.scale > 1.01);
            }}
            zoomAnimation={{ disabled: true }}
            autoAlignment={{ disabled: true }}
            velocityAnimation={{ disabled: true }}
          >
            <TransformComponent
              wrapperStyle={{ width: "100%", height: "100%" }}
              contentStyle={{ width: "100%", height: "100%" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- Request the full-resolution URL only in the open viewer. */}
              <img
                src={photo.fullSrc}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                draggable={false}
                className="jewellery-photo h-full w-full select-none object-contain"
              />
            </TransformComponent>
          </TransformWrapper>
        </div>

        <footer className="flex flex-wrap items-center justify-center gap-2 border-t border-ivory/15 px-3 py-2.5">
          <button
            type="button"
            aria-label={copy.zoom.prev}
            className={buttonClass}
            disabled={index === 0}
            onClick={() => movePhoto(-1)}
          >
            ←
          </button>
          <span role="status" className="min-w-12 text-center text-sm tabular-nums">
            {copy.gallery.angleLabel(index, photos.length)}
          </span>
          <button
            type="button"
            aria-label={copy.zoom.next}
            className={buttonClass}
            disabled={index === photos.length - 1}
            onClick={() => movePhoto(1)}
          >
            →
          </button>
          <button
            type="button"
            aria-label={copy.zoom.zoomOut}
            className={buttonClass}
            onClick={() => transformRef.current?.zoomOut(0.5, 0)}
          >
            −
          </button>
          <button
            type="button"
            aria-label={copy.zoom.zoomIn}
            className={buttonClass}
            onClick={() => transformRef.current?.zoomIn(0.5, 0)}
          >
            +
          </button>
          {isZoomed && (
            <button
              type="button"
              className={buttonClass}
              onClick={() => {
                transformRef.current?.resetTransform(0);
                setIsZoomed(false);
              }}
            >
              {copy.zoom.reset}
            </button>
          )}
        </footer>
      </div>
    </dialog>
  );
}
