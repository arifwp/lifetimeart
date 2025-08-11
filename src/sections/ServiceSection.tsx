"use client";

import { ServiceAccordion } from "@/components/ServiceAccordion";
import { TitleBadge } from "@/components/TitleBadge";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export interface ServiceAccordionItem {
  id: number;
  title: string;
  icon: string;
  img: string;
  content: string;
}

const accordionItems: ServiceAccordionItem[] = [
  {
    id: 1,
    title: "Bathroom",
    icon: "/icons/bathrooms-icon.svg",
    img: "/images/bathroom.svg",
    content:
      "At LifetimeArt, we design and build stunning kitchens tailored to your style and needs. Whether you're after a sleek modern space or a classic, timeless look, our expert team delivers high-quality craftsmanship, functionality, and attention to detail to create the heart of your home.",
  },
  {
    id: 2,
    title: "Loft Conversions",
    icon: "/icons/loft-conversions-icon.svg",
    img: "/images/loft-conversion.svg",
    content:
      "Transform unused loft space into a beautiful, practical part of your home. From cozy bedrooms to bright home offices, we handle everything from structural adjustments to finishing touches, ensuring your new space is safe, stylish, and seamlessly integrated with your existing home.",
  },
  {
    id: 3,
    title: "Kitchens",
    icon: "/icons/bathrooms-icon.svg",
    img: "/images/kitchen.svg",
    content:
      "We create bathrooms that balance relaxation and practicality, with designs ranging from spa-inspired retreats to minimalist, functional spaces. Our team sources high-quality fixtures and finishes, ensuring durability, elegance, and comfort for years to come.",
  },
  {
    id: 4,
    title: "Extensions",
    icon: "/icons/extensions-icon.svg",
    img: "/images/extension.svg",
    content:
      "Expand your living space without compromising on style. Whether it’s a kitchen extension, a new family room, or an entire additional floor, we work closely with you to design and build an extension that complements your home and adds value.",
  },
  {
    id: 5,
    title: "Restorations",
    icon: "/icons/restorations-icon.svg",
    img: "/images/restoration.svg",
    content:
      "Preserve the charm of your property while upgrading it for modern living. Our restoration work combines traditional craftsmanship with modern techniques to breathe new life into historic or worn-down spaces.",
  },
  {
    id: 6,
    title: "External Works",
    icon: "/icons/external-works-icon.svg",
    img: "/images/external-work.svg",
    content:
      "Enhance the beauty and functionality of your outdoor areas. From garden landscaping to patios, pathways, and exterior lighting, we create inviting spaces that connect your home to nature.",
  },
];

export const ServiceSection = () => {
  const [selectedItem, setSelectedItem] = useState<ServiceAccordionItem>(
    accordionItems[0]
  );

  const handleAccordionChange = (value: string) => {
    const id = Number(value?.replace("item-", ""));
    const foundItem = accordionItems.find((item) => item.id === id);

    if (foundItem) {
      setSelectedItem(foundItem);
    }
  };

  return (
    <section id="service" className="w-full bg-[#FAFAFA]">
      <div className="w-full max-w-7xl mx-auto py-20 px-10 gap-24 flex flex-col">
        {/* Title & Subtitle */}
        <motion.div
          className="w-full gap-4 flex flex-col justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <TitleBadge title="Services" />

          <h1 className="text-5xl text-center font-medium text-(--black-primary)">
            What we do
          </h1>

          <p className="text-(--black-secondary) text-center text-base font-normal">
            Find out which one of our services fit the needs of your project
          </p>
        </motion.div>

        {/* Content */}
        <div className="w-full gap-20 flex flex-col lg:flex-row">
          {/* Image */}
          <div className="flex flex-1 justify-center items-center">
            <motion.div
              key={selectedItem.img}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative w-full  h-full flex flex-1 aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                className="object-cover"
                src={selectedItem.img}
                alt={selectedItem.title}
                fill
              />
            </motion.div>
          </div>

          {/* Content Accordion */}
          <div className="flex flex-1 items-center justify-center">
            <ServiceAccordion
              data={accordionItems}
              onChange={handleAccordionChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
