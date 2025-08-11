"use client";

import { FaqAccordion } from "@/components/FaqAccordion";
import { TitleBadge } from "@/components/TitleBadge";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

export const FaqSection = () => {
  return (
    <section id="faq" className="w-full bg-white">
      <div className="w-full max-w-7xl mx-auto py-10 px-15 xl:py-20 xl:px-20 gap-20 flex flex-col xl:flex-row items-center xl:items-start">
        {/* Title Section */}
        <motion.div
          className="gap-2 flex flex-1 flex-col items-center justify-center xl:items-start"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <TitleBadge title="FAQs" />
          <h1 className="font-medium text-5xl text-center xl:text-start text-(--black-primary)">
            Answering Your Questions
          </h1>

          <p className="text-center xl:text-start text-xl font-normal text-(--black-secondary)">
            Got more questions? Send us your enquiry below
          </p>

          {/* CTA Button Get In Touch */}
          <div className="w-fit mt-12 py-[10px] px-4 gap-6 flex bg-(--color-primary)/10 hover:bg-(--color-primary)/20 transition-colors duration-300 ease-out rounded-4xl items-center justify-center cursor-pointer">
            Get In Touch
            {/* Icon Button */}
            <div className="p-2 bg-(--black-primary) flex items-center justify-center rounded-full">
              <ArrowUpRightIcon className="size-5 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Accordion FAQs */}
        <div className="w-full flex flex-col">
          <FaqAccordion />
        </div>
      </div>
    </section>
  );
};
