"use client";

import clsx from "clsx";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type ImageItem = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type AutoScrollImagesProps = {
  images: ImageItem[];

  speed?: number;

  resumeAutoscrollDelay?: number;
  className?: string;
  imageClassName?: string;

  gapClassName?: string;

  showDotsMobile?: boolean;
};

export function AutoScrollImages({
  images,
  speed = 40,
  resumeAutoscrollDelay = 1200,
  className,
  imageClassName,
  gapClassName = "gap-6",
  showDotsMobile = true,
}: AutoScrollImagesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, {
    amount: 0.2,
    margin: "0px 0px -10% 0px",
  });
  const x = useMotionValue(0);
  const [singleSetWidth, setSingleSetWidth] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const interactTimeout = useRef<number | null>(null);

  const data = useMemo(() => [...images, ...images], [images]);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const half = el.scrollWidth / 2;
    setSingleSetWidth(half);

    x.set(normalizeX(x.get(), half));
  }, [x]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (trackRef.current) ro.observe(trackRef.current);

    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      const canScroll =
        isInView && !isInteracting && singleSetWidth > 0 && speed > 0;

      if (canScroll) {
        let nx = x.get() - speed * dt;
        if (nx <= -singleSetWidth) {
          nx += singleSetWidth;
        }
        x.set(nx);
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, isInteracting, singleSetWidth, speed, x]);

  const [activeIndex, setActiveIndex] = useState(0);
  useMotionValueEvent(x, "change", (val) => {
    if (!singleSetWidth || images.length === 0) return;
    const segment = singleSetWidth / images.length;
    let progress = -val % singleSetWidth;
    if (progress < 0) progress += singleSetWidth;
    const idx = Math.round(progress / Math.max(1, segment)) % images.length;
    setActiveIndex(idx);
  });

  const normalizeX = (value: number, setWidth: number) => {
    if (setWidth <= 0) return value;
    const m = ((value % setWidth) + setWidth) % setWidth;
    return m - setWidth;
  };

  const handleDragStart = () => {
    setIsInteracting(true);
    if (interactTimeout.current) {
      window.clearTimeout(interactTimeout.current);
      interactTimeout.current = null;
    }
  };

  const handlePointerDown = () => {
    setIsInteracting(true);
    if (interactTimeout.current) {
      window.clearTimeout(interactTimeout.current);
      interactTimeout.current = null;
    }
  };

  const handleDragEnd = () => {
    x.set(normalizeX(x.get(), singleSetWidth));

    interactTimeout.current = window.setTimeout(() => {
      setIsInteracting(false);
    }, resumeAutoscrollDelay);
  };

  const gotoIndex = (index: number) => {
    if (singleSetWidth <= 0 || images.length === 0) return;
    setIsInteracting(true);
    const segment = singleSetWidth / images.length;
    const target = -index * segment;

    x.set(normalizeX(target, singleSetWidth));
    if (interactTimeout.current) window.clearTimeout(interactTimeout.current);
    interactTimeout.current = window.setTimeout(() => {
      setIsInteracting(false);
    }, resumeAutoscrollDelay);
  };

  return (
    <motion.div
      ref={containerRef}
      className={clsx("w-full overflow-hidden relative", className)}
      initial={{ opacity: 0, x: -120 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Gradient fade edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent"
      />

      <motion.div
        ref={trackRef}
        className={clsx("flex items-center", gapClassName)}
        style={{ x }}
        drag="x"
        dragElastic={0.1}
        dragMomentum
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onPointerDown={handlePointerDown}
      >
        {data.map((img, i) => (
          <div key={`${img.src}-${i}`} className="flex-shrink-0">
            <Image
              src={img.src || "/placeholder.svg"}
              alt={img.alt}
              width={img.width ?? 360}
              height={img.height ?? 240}
              quality={70}
              className={clsx("rounded-xl object-cover", imageClassName)}
            />
          </div>
        ))}
      </motion.div>

      {/* Dots pagination (mobile only) */}
      {showDotsMobile && images.length > 1 ? (
        <div className="md:hidden absolute left-0 right-0 bottom-0 flex items-center justify-center gap-2">
          {images.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Go to image ${idx + 1}`}
                aria-current={isActive ? "true" : "false"}
                onClick={() => gotoIndex(idx)}
                className={clsx(
                  "h-2 rounded-full transition-all",
                  isActive ? "w-6 bg-neutral-800" : "w-2 bg-neutral-300"
                )}
              />
            );
          })}
        </div>
      ) : null}
    </motion.div>
  );
}
