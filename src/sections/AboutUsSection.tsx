"use client";

import { AutoScrollImages } from "@/components/AutoScrollImages";
import { TitleBadge } from "@/components/TitleBadge";
import { motion, easeOut } from "framer-motion";

interface AboutImageItem {
  id: number;
  src: string;
  alt: string;
}

interface AboutStateItem {
  id: number;
  count: string;
  title: string;
  description: string;
}

const images: AboutImageItem[] = [
  {
    id: 1,
    src: "/images/about-1.svg",
    alt: "Modern Kitchen Renovation",
  },
  {
    id: 2,
    src: "/images/about-2.svg",
    alt: "Luxury Bathroom Remodel",
  },
  {
    id: 3,
    src: "/images/about-3.svg",
    alt: "Garage Conversion Project",
  },
  {
    id: 4,
    src: "/images/about-4.svg",
    alt: "Home Exterior Improvement",
  },
  {
    id: 5,
    src: "/images/about-5.svg",
    alt: "Living Room Renovation",
  },
];

const aboutStateRows: AboutStateItem[] = [
  {
    id: 1,
    count: "8",
    title: "Years experience",
    description: "Improving homes with expert craftsmanship for years",
  },
  {
    id: 2,
    count: "26",
    title: "Projects completed",
    description: "Over 250 successful projects delivered with quality and care",
  },
  {
    id: 3,
    count: "26",
    title: "Skilled Tradespeople",
    description: "Our team of 30 experts ensures top-quality results",
  },
  {
    id: 4,
    count: "100%",
    title: "Client satisfaction",
    description: "All of our clients are satisfied with our work and service",
  },
];

export const AboutUsSection = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: easeOut },
    },
  };

  const paragraphVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: easeOut, delay: 0.4 },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: easeOut },
    },
  };

  return (
    <section id="about" className="w-full bg-white">
      <div className="w-full flex flex-col max-w-7xl mx-auto px-10">
        {/* Title & Pill */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-30 gap-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            variants={titleVariants}
            className="gap-1 flex flex-1 flex-col"
          >
            <TitleBadge title="About us" />
            <h1 className="text-black text-start font-medium text-[40px] xl:text-[48px] whitespace-pre-line">
              {"Home Improvement Specialists".split(" ").join("\n")}
            </h1>
          </motion.div>

          {/* Intro Paragraph */}
          <motion.div
            variants={paragraphVariants}
            className="flex flex-1 flex-col"
          >
            <p className="text-xl text-start text-black font-normal">
              Welcome to LifetimeArt , your trusted home improvement experts,
              dedicated to transforming homes with precision and care. With
              years of experience in building kitchens, bathrooms, garages, and
              more, we take pride in delivering top-quality craftsmanship and a
              seamless customer experience. Our mission is to bring your vision
              to life while ensuring clear communication and expert guidance at
              every step. Let’s create a home you’ll love!
            </p>
          </motion.div>
        </motion.div>

        {/* Autoscroll Images */}
        <div>
          <AutoScrollImages
            images={images}
            speed={50}
            resumeAutoscrollDelay={1200}
            gapClassName="gap-6"
            imageClassName="h-[300px] w-[420px] shadow-md"
            showDotsMobile
            className="mx-auto max-w-[100vw]"
          />
        </div>

        {/* Stats Row */}
        <motion.div
          className="py-30 gap-30 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {aboutStateRows.map((item) => (
            <motion.div
              key={item.id}
              className="flex flex-col"
              variants={statVariants}
            >
              <p className="text-[72px] font-light">{item.count}</p>

              <p className="text-[20px] font-semibold">{item.title}</p>

              <p className="text-base font-normal text-[#3D3D47]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
