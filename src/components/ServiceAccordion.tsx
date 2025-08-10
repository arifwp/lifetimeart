import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ServiceAccordionItem } from "@/sections/ServiceSection";
import { motion } from "framer-motion";
import Image from "next/image";

export const ServiceAccordion = ({
  data,
  onChange,
}: {
  data: ServiceAccordionItem[];
  onChange: (value: string) => void;
}) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="w-full"
      defaultValue="item-1"
      onValueChange={onChange}
    >
      {data.map((item) => (
        <AccordionItem key={item.id} value={`item-${item.id}`}>
          <AccordionTrigger className="hover:no-underline hover:text-(--black-secondary) transition-colors duration-300 no-underline flex items-center justify-between cursor-pointer text-xl font-medium">
            <div className="flex gap-5 items-center">
              <div className="w-10 h-10 aspect-square relative">
                <Image
                  className="object-contain"
                  src={item.icon}
                  alt={item.title}
                  fill
                />
              </div>
              {item.title}
            </div>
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
