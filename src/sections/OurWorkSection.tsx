"use client";

import { TitleBadge } from "@/components/TitleBadge";
import { WorkCard } from "@/components/WorkCard";
import { WorkCarousel } from "@/components/WorkCarousel";
import clsx from "clsx";
import { motion } from "framer-motion";

export interface WorkItem {
  id: number;
  title: string;
  subtitle: string;
  img: string;
  badge: { category: string; duration: string };
  customer: {
    avatar: string;
    name: string;
    quote: string;
  };
}

const works: WorkItem[] = [
  {
    id: 1,
    title: "Modern kitchen refit",
    subtitle:
      "This kitchen transformation brought sleek, modern design and enhanced  functionality to our client’s home. We installed custom cabinetry, high-quality worktops, and state-of-the-art appliances, creating a stylish yet practical space perfect for cooking and entertaining. With attention to every detail, we delivered a kitchen that balances aesthetics and usability.",
    img: "/images/work-modern-kitchen.svg",
    badge: {
      category: "Kitchen",
      duration: "4 weeks",
    },
    customer: {
      avatar: "/images/rachel-morgan.svg",
      name: "Rachel Morgan",
      quote:
        "LifetimeArt completely transformed our kitchen, making it both beautiful and highly functional. The craftsmanship was outstanding, and the team was professional and communicative throughout. We couldn’t be happier with the result!",
    },
  },
  {
    id: 2,
    title: "External garden path build",
    subtitle:
      "Our team designed and built a durable, visually appealing garden path to enhance the outdoor space. Using premium materials, we created a seamless walkway that blends naturally with the landscape, providing both functionality and aesthetic charm. The result is a stylish, well-crafted path that elevates the overall garden design.",
    img: "/images/work-external-garden.svg",
    badge: {
      category: "External Works",
      duration: "6 weeks",
    },
    customer: {
      avatar: "/images/michael-turner.svg",
      name: "Michael Turner",
      quote:
        "The team at LifetimeArt did an amazing job on our garden path. It’s sturdy, looks fantastic, and has completely transformed our outdoor space. They listened to our vision and delivered exactly what we wanted—highly recommended!",
    },
  },
  {
    id: 3,
    title: "Bathroom renovation",
    subtitle:
      "We revitalized this bathroom with a fresh, modern design, incorporating high-end tiling, sleek fixtures, and efficient lighting. The layout was optimized to maximize space, creating a luxurious and relaxing atmosphere. The final result is a beautifully crafted bathroom that enhances both comfort and functionality.",
    img: "/images/work-bathroom.svg",
    badge: {
      category: "Kitchen",
      duration: "4 weeks",
    },
    customer: {
      avatar: "/images/laura-davies.svg",
      name: "Laura Davies",
      quote:
        "LifetimeArt completely transformed our kitchen, making it both beautiful and highly functional. The craftsmanship was outstanding, and the team was professional and communicative throughout. We couldn’t be happier with the result!",
    },
  },
];

export const OurWorkSection = () => {
  return (
    <section id="our-work" className="w-full bg-white">
      <div className="w-full max-w-7xl mx-auto py-20 px-10 gap-24 flex flex-col">
        {/* Title & Subtitle */}
        <motion.div
          className="w-full gap-4 flex flex-col justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <TitleBadge title="Our work" />

          <h1 className="text-5xl text-center font-medium text-(--black-primary)">
            Get inspired by our work
          </h1>

          <p className="max-w-100 text-center text-(--black-secondary) text-base font-normal">
            See how we&apos;ve transformed homes with our expert craftsmanship
            and attention to detail.
          </p>
        </motion.div>

        {/* Desktop */}
        <div className="hidden lg:flex w-full gap-10 xl:gap-0 flex-col">
          {works.map((item, index) => (
            <motion.div
              key={item.id}
              className={clsx("xl:h-screen")}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.15,
              }}
            >
              <WorkCard data={item} index={index} />
            </motion.div>
          ))}
        </div>

        {/* Mobile */}
        <div className="flex lg:hidden w-full flex-col">
          <WorkCarousel data={works} />
        </div>
      </div>
    </section>
  );
};
