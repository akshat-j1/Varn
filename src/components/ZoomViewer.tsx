"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  TransformComponent,
  TransformWrapper,
  type ReactZoomPanPinchContentRef,
} from "react-zoom-pan-pinch";
import type { GalleryPhoto } from "./Gallery";

type ZoomViewerProps = {
  photos: readonly GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
};

const buttonClass =
  "min-h-11 min-w-11 rounded-md border border-white/50 px-2 focus-visible:outline-2 focus-visible:outline-offset-2";

export default function ZoomViewer({ photos, initialIndex, onClose }: ZoomViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const transformRef = useRef<ReactZoomPanPinchContentRef>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const touchZoomAt = useRef(-Infinity);
  const [index, setIndex] = useState(initialIndex);
  const photo = photos[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    dialog.showModal();

    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);

  if (!photo) return null;

  function movePhoto(direction: -1 | 1) {
    setIndex((current) => Math.max(0, Math.min(photos.length - 1, current + direction)));
  }

  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    swipeStart.current =
      event.touches.length === 1 && transformRef.current?.state.scale === 1
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  }

  function endSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || event.touches.length || transformRef.current?.state.scale !== 1) return;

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
      aria-label="Photo zoom"
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden overscroll-contain bg-[#1C0B12] text-[#FBF7F0]"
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
        <header className="flex items-center justify-end gap-2 p-3">
          <button autoFocus type="button" className={buttonClass} onClick={onClose}>
            Band karein
          </button>
        </header>

        <div
          className="min-h-0 touch-none overflow-hidden"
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
                className="h-full w-full select-none object-contain"
              />
            </TransformComponent>
          </TransformWrapper>
        </div>

        <footer className="flex flex-wrap items-center justify-center gap-2 p-3">
          <button
            type="button"
            aria-label="Pichhli photo"
            className={`${buttonClass} disabled:opacity-50`}
            disabled={index === 0}
            onClick={() => movePhoto(-1)}
          >
            ←
          </button>
          <span role="status" className="px-1 tabular-nums">
            {index + 1} / {photos.length}
          </span>
          <button
            type="button"
            aria-label="Agli photo"
            className={`${buttonClass} disabled:opacity-50`}
            disabled={index === photos.length - 1}
            onClick={() => movePhoto(1)}
          >
            →
          </button>
          <button
            type="button"
            aria-label="Zoom kam karein"
            className={buttonClass}
            onClick={() => transformRef.current?.zoomOut(0.5, 0)}
          >
            −
          </button>
          <button
            type="button"
            aria-label="Zoom badhayein"
            className={buttonClass}
            onClick={() => transformRef.current?.zoomIn(0.5, 0)}
          >
            +
          </button>
        </footer>
      </div>
    </dialog>
  );
}
