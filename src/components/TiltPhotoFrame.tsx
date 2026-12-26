"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { copy } from "@/lib/copy";

type TiltPhotoFrameProps = {
  layoutId?: string;
  children: ReactNode;
};

const MAX_TILT_DEG = 6;

export default function TiltPhotoFrame({ layoutId, children }: TiltPhotoFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const rotateY = useTransform(smoothX, [-1, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]);
  const rotateX = useTransform(smoothY, [-1, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]);
  const shadow = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => {
      const offsetX = -x * 14;
      const offsetY = 18 - y * 10;
      const blur = 36 + Math.hypot(x, y) * 14;
      return `${offsetX.toFixed(1)}px ${offsetY.toFixed(1)}px ${blur.toFixed(1)}px -16px rgba(28, 11, 18, 0.34)`;
    },
  );

  function updateFromPointer(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !draggingRef.current) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  }

  function resetTilt() {
    draggingRef.current = false;
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div className="w-full" style={{ perspective: 1000 }}>
      <motion.div
        ref={containerRef}
        layoutId={layoutId}
        onPointerDown={(event) => {
          if (prefersReducedMotion) return;
          draggingRef.current = true;
          updateFromPointer(event);
        }}
        onPointerMove={updateFromPointer}
        onPointerUp={resetTilt}
        onPointerCancel={resetTilt}
        onPointerLeave={resetTilt}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                boxShadow: shadow,
                transformStyle: "preserve-3d",
              }
        }
        className="rounded-xl will-change-transform"
      >
        {children}
      </motion.div>
      {!prefersReducedMotion && (
        <p className="mt-1.5 text-center text-[11px] text-ink-muted">
          {copy.detail.tiltHint}
        </p>
      )}
    </div>
  );
}
