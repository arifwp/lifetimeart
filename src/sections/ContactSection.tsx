"use client";

import { InputPrimary } from "@/components/InputPrimary";
import { LabelPrimary } from "@/components/LabelPrimary";
import { TitleBadge } from "@/components/TitleBadge";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface OfficeItem {
  id: number;
  title: string;
  content: string;
}

const officeInfos: OfficeItem[] = [
  { id: 1, title: "Office", content: "150 Old Park Ln, London W1K 1QZ" },
  { id: 2, title: "Email", content: "hello@refit.com" },
  { id: 3, title: "Telephone", content: "07716 534984" },
];

export const ContactSection = () => {
  const titleRef = useRef(null);
  const formRef = useRef(null);

  const isTitleInView = useInView(titleRef, { once: true, amount: 0.3 });
  const isFormInView = useInView(formRef, { once: true, amount: 0.3 });

  return (
    <section id="contact" className="w-full">
      <div className="w-full max-w-7xl mx-auto px-5">
        <div className="w-full py-15 px-5 xl:py-20 xl:px-20 gap-25 flex flex-col lg:flex-row rounded-xl bg-(--black-primary)">
          {/* Title & Description & Social Media */}
          <motion.div
            ref={titleRef}
            initial={{ opacity: 0, y: 50 }}
            animate={
              isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="gap-12 flex flex-1 flex-col"
          >
            {/* Title */}
            <div className="w-full gap-5 flex flex-col">
              <TitleBadge className="!bg-[#28282C]" title="Contact" />
              <h1 className="font-medium text-5xl text-white">Get in touch</h1>

              <p className="text-xl text-[#D0D1DB]">
                For any inquiries or to explore your vision further, we invite
                you to contact our professional team using the details provided
                below.
              </p>
            </div>

            {/* Description */}
            <div className="w-full gap-4 flex flex-col">
              {officeInfos.map((item) => (
                <div
                  key={item.id}
                  className="w-full gap-3 flex flex-col xl:flex-row"
                >
                  <p className="font-semibold text-white">{item.title}</p>

                  <p className="font-normal text-[#D0D1DB]">{item.content}</p>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="w-full gap-4 flex flex-col">
              <h4 className="font-semibold text-lg text-white">Follow Us</h4>

              <div className="w-full gap-5 flex">
                <div className="relative w-6 h-6 aspect-square cursor-pointer">
                  <Image
                    className="object-contain"
                    alt="Logo Instagram"
                    src={"/icons/instagram-icon.svg"}
                    fill
                  />
                </div>

                <div className="relative w-6 h-6 aspect-square cursor-pointer">
                  <Image
                    className="object-contain"
                    alt="Logo Tiktok"
                    src={"/icons/tiktok-icon.svg"}
                    fill
                  />
                </div>

                <div className="relative w-6 h-6 aspect-square cursor-pointer">
                  <Image
                    className="object-contain"
                    alt="Logo X"
                    src={"/icons/x-icon.svg"}
                    fill
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, y: 50 }}
            animate={
              isFormInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
            }
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="p-5 gap-5 bg-white flex flex-1 flex-col rounded-xl"
          >
            <div className="w-full space-y-[7px] flex flex-col">
              <LabelPrimary label="Name" isRequired={true} />
              <InputPrimary placeholder="John Smith" />
            </div>

            <div className="w-full space-y-[7px] flex flex-col">
              <LabelPrimary label="Email" isRequired={true} />
              <InputPrimary placeholder="johnsmith@gmail.com" />
            </div>

            <div className="w-full space-y-[7px] flex flex-col">
              <LabelPrimary label="Phone Number" />
              <InputPrimary placeholder="+44789 123456" />
            </div>

            <div className="w-full space-y-[7px] flex flex-col">
              <LabelPrimary label="Message" isRequired={true} />
              <textarea
                className="input-primary h-[150px]"
                placeholder="Hello, I'd like to enquire about..."
              ></textarea>
            </div>

            {/* Button Send */}
            <div className="w-full py-[11px] rounded-md bg-(--black-primary)/75 cursor-pointer items-center justify-center hover:bg-(--black-primary) transition-colors duration-300 ease-out">
              <p className="font-medium text-white text-center">Send Message</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
