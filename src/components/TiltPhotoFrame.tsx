"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

type TiltPhotoFrameProps = {
  children: ReactNode;
};

const MAX_TILT_DEG = 6;
const SWIPE_LOCK_PX = 8;

export default function TiltPhotoFrame({ children }: TiltPhotoFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const gestureRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    mode: "pending" | "tilt" | "swipe";
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    mode: "pending",
  });

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const rotateY = useTransform(smoothX, [-1, 1], [-MAX_TILT_DEG, MAX_TILT_DEG]);
  const rotateX = useTransform(smoothY, [-1, 1], [MAX_TILT_DEG, -MAX_TILT_DEG]);
  const shadow = useTransform([smoothX, smoothY], ([x, y]: number[]) => {
    const offsetX = -x * 14;
    const offsetY = 18 - y * 10;
    const blur = 36 + Math.hypot(x, y) * 14;
    return `${offsetX.toFixed(1)}px ${offsetY.toFixed(1)}px ${blur.toFixed(1)}px -16px rgba(28, 11, 18, 0.34)`;
  });

  function applyTilt(clientX: number, clientY: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  }

  function resetTilt() {
    gestureRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      mode: "pending",
    };
    rawX.set(0);
    rawY.set(0);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !event.isPrimary) {
      resetTilt();
      return;
    }
    gestureRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      mode: "pending",
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = gestureRef.current;
    if (
      prefersReducedMotion ||
      !gesture.active ||
      gesture.pointerId !== event.pointerId
    ) {
      return;
    }

    if (gesture.mode === "swipe") return;

    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (gesture.mode === "pending") {
      if (absX < SWIPE_LOCK_PX && absY < SWIPE_LOCK_PX) return;

      // Horizontal angle swipes must never tilt the photo frame.
      if (absX > absY * 1.15) {
        gesture.mode = "swipe";
        rawX.set(0);
        rawY.set(0);
        return;
      }

      gesture.mode = "tilt";
    }

    applyTilt(event.clientX, event.clientY);
  }

  return (
    <div className="w-full" style={{ perspective: 1000 }}>
      <motion.div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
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
    </div>
  );
}
