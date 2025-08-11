"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

interface FaqItem {
  id: number;
  title: string;
  content: string;
}

const faqs: FaqItem[] = [
  {
    id: 1,
    title: "What area are you based in?",
    content:
      "We primarily serve London and surrounding areas, butdepending on the project, we may be able to travel further. Get in touch to discuss your location and project needs.",
  },
  {
    id: 2,
    title: "How long does a typical project take?",
    content:
      "Project timelines vary depending on size and complexity. We’ll provide an estimated schedule during your consultation and keep you updated throughout the process.",
  },
  {
    id: 3,
    title: "Do you offer free quotes?",
    content:
      "Yes, we offer free, no-obligation quotes. Our team will visit your property, assess your needs, and provide a detailed breakdown.",
  },
  {
    id: 4,
    title: "Will I need planning permission for my project?",
    content:
      "This depends on the type and scope of your project. We can guide you through local regulations and help with applications if needed.",
  },
  {
    id: 5,
    title: "Do you provide a guarantee for your work?",
    content:
      "Absolutely. All of our work is backed by a guarantee for quality and durability, giving you peace of mind.",
  },
  {
    id: 6,
    title: "Can I stay in my home while the work is being done?",
    content:
      "In most cases, yes—though it may depend on the scope of work and areas affected. We’ll discuss options to minimise disruption.",
  },
  {
    id: 7,
    title: "How do I get started with a project?",
    content:
      "Simply get in touch with our team. We’ll arrange a consultation, discuss your ideas, and prepare a tailored plan and quote.",
  },
];

export const FaqAccordion = () => {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full space-y-5"
      defaultValue="item-1"
    >
      {faqs.map((item) => (
        <AccordionItem
          key={item.id}
          value={`item-${item.id}`}
          className="py-6 px-5 rounded-3xl bg-[#FAFAFA] border-1 border-[#E6E6E6]"
        >
          <AccordionTrigger className="hover:no-underline hover:text-(--black-secondary) transition-colors duration-300 no-underline flex items-center justify-between cursor-pointer text-xl font-medium">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="text-base font-normal"
            >
              {item.content}
            </motion.p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
