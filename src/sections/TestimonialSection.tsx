"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TitleBadge } from "@/components/TitleBadge";

export interface TestimonialItem {
  id: number;
  star: number;
  quote: string;
  avatar: string;
  name: string;
}

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    star: 5,
    quote:
      "I couldn’t be happier with my loft conversion. The attention to detail and quality of work were outstanding. Refit made the whole process smooth and stress-free!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 2,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 3,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 4,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 5,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 6,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 7,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 8,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 9,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
  {
    id: 10,
    star: 5,
    quote:
      "Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!",
    avatar: "/images/laura-davies.svg",
    name: "Emily Carter",
  },
];

type Direction = "rtl" | "ltr";

function MarqueeRow({
  items,
  direction,
  isPlaying,
  pxPerSecond = 60,
}: {
  items: TestimonialItem[];
  direction: Direction;
  isPlaying: boolean;
  pxPerSecond?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const controls = useAnimation();
  const [duration, setDuration] = useState<number>(30);

  useEffect(() => {
    const compute = () => {
      const el = trackRef.current;
      if (!el) return;

      const halfDistance = el.scrollWidth / 2;
      const seconds = halfDistance / pxPerSecond;

      setDuration(Math.max(12, Math.min(60, seconds)));
    };
    compute();
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => compute())
        : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);

    const onResize = () => compute();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (ro && containerRef.current) ro.unobserve(containerRef.current);
    };
  }, [pxPerSecond]);

  useEffect(() => {
    if (!isPlaying) {
      controls.stop();
      return;
    }
    controls.start({
      x: direction === "rtl" ? ["0%", "-50%"] : ["-50%", "0%"],
      transition: {
        duration,
        ease: "linear",
        repeat: Number.POSITIVE_INFINITY,
      },
    });
  }, [controls, direction, duration, isPlaying]);

  const loopItems = [...items, ...items];

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden"
      aria-live="off"
    >
      <motion.div
        ref={trackRef}
        className="flex items-stretch gap-8"
        style={{ willChange: "transform" }}
        animate={controls}
        initial={{ x: direction === "rtl" ? "0%" : "-50%" }}
      >
        {loopItems.map((item, idx) => (
          <TestimonialCard key={`${item.id}-${idx}`} data={item} />
        ))}
      </motion.div>
    </div>
  );
}

export const TestimonialSection = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, {
    amount: 0.2,
    margin: "0px 0px -10% 0px",
  });

  const top = testimonials.slice(0, 5);
  const bottom = testimonials.slice(5, 10);

  return (
    <section id="testimonial" className="w-full bg-white">
      <div
        ref={sectionRef}
        className="w-full max-w-7xl mx-auto py-20 px-6 md:px-10 gap-16 md:gap-24 flex flex-col"
      >
        {/* Title & Subtitle */}
        <motion.div
          className="w-full gap-4 flex flex-col justify-center items-center text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <TitleBadge title="Testimonials" />

          <h2 className="text-3xl md:text-5xl font-medium text-[var(--black-primary,_#111827)]">
            Hear from our clients
          </h2>

          <p className="max-w-[700px] text-[var(--black-secondary,_#4B5563)] text-base md:text-lg">
            Hear from our happy clients about their experience working with
            Refit and the quality of our craftsmanship.
          </p>
        </motion.div>

        {/* Autoscroll Testimonial Card */}
        <div className="flex flex-col gap-8 md:gap-12">
          <MarqueeRow items={top} direction="rtl" isPlaying={inView} />
          <MarqueeRow items={bottom} direction="ltr" isPlaying={inView} />
        </div>
      </div>
    </section>
  );
};
