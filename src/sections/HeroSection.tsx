"use client";

import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { StarIcon } from "@heroicons/react/24/solid";
import { easeOut, motion, Variants } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export const HeroSection = () => {
  const [isCtaHover, setIsCtaHover] = useState(false);

  const popIn: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: easeOut },
    },
  };

  const lineReveal: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: easeOut,
        delay: i * 0.15,
      },
    }),
  };

  const fadeInDelayed: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3, ease: easeOut } },
  };

  const imageFadeScale: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: easeOut },
    },
  };

  const testimonialSlideIn: Variants = {
    hidden: { opacity: 0, x: 50, y: 50 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.3, ease: easeOut },
    },
  };

  return (
    <div className="w-full bg-(--black-primary)" data-section="hero">
      <div className="max-w-7xl mx-auto h-[100dvh] px-5 pb-5 pt-[98px] xl:py-20 xl:px-8 gap-4 flex relative">
        {/* Title Text */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="h-full px-10 py-10 gap-6 flex flex-1 flex-col justify-end xl:justify-center absolute left-0 top-0 z-[1] xl:static xl:z-0"
        >
          {/* Badge */}
          <motion.div
            variants={popIn}
            className="w-fit py-2 px-4 gap-4 flex rounded-full bg-[#28282C] items-center"
          >
            {/* Circle */}
            <div className="w-4 h-4 rounded-full bg-white/60 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>

            {/* Text */}
            <p className="text-white text-sm">Available for work</p>
          </motion.div>

          {/* Headline */}
          {["Your trusted partner for quality home improvement"].map(
            (line, i) => (
              <motion.h1
                key={i}
                custom={i}
                variants={lineReveal}
                initial="hidden"
                animate="visible"
                className="text-[40px] lg:text-[56px] text-white font-medium"
              >
                {line}
              </motion.h1>
            )
          )}

          {/* Paragraph fadeIn after headline */}
          <motion.h3
            variants={fadeInDelayed}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
            className="max-w-120 flex text-white text-base/8 sm:text-[20px]"
          >
            LifetimeArt delivers expert home improvements, creating beautiful
            and functional spaces with quality craftsmanship.
          </motion.h3>

          {/* Call to Action Button */}
          <motion.div
            variants={fadeInDelayed}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.8 }}
            whileHover={{ y: -5, transition: { duration: 0.2, ease: easeOut } }}
            onHoverStart={() => setIsCtaHover(true)}
            onHoverEnd={() => setIsCtaHover(false)}
            className="w-fit py-[10px] px-4 gap-4 backdrop-blur-xs bg-white/10 flex items-center rounded-full cursor-pointer"
          >
            {/* Button Icon */}
            <motion.div
              layout
              style={{ order: isCtaHover ? 2 : 0 }}
              className="p-2 bg-white rounded-full"
            >
              <ArrowUpRightIcon className="size-4 text-(--black-primary)" />
            </motion.div>

            <motion.p
              layout
              style={{ order: 1 }}
              className="text-base text-white font-medium"
            >
              Work with us
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Overlay & Image */}
        <div className="flex flex-1 z-0 relative">
          {/* Image */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={imageFadeScale}
            className="relative w-full h-full object-cover rounded-2xl overflow-hidden"
          >
            <Image
              className="object-cover"
              alt="Hero image"
              src={"/images/hero-image.svg"}
              fill
            />
          </motion.div>

          {/* Testimonial Card */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={testimonialSlideIn}
            transition={{ delay: 1 }}
            className="hidden xl:flex flex-col w-60 h-fit rounded-lg backdrop-blur-sm bg-(--color-primary)/30 p-6 gap-[9px] absolute bottom-4 right-4"
          >
            <div className="gap-1 flex">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon key={index} className="size-5 text-white" />
              ))}
            </div>

            <p className="text-sm text-white">
              {`"LifetimeArt has been a game-changer for my home. Their ability to blend functionality with exquisite design is unparalleled."`}
            </p>
          </motion.div>

          {/* Overlay for mobile */}
          <div className="w-full h-full bg-(--black-primary)/80 absolute top-0 left-0 xl:hidden" />
        </div>
      </div>
    </div>
  );
};
