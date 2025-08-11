"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { WorkItem } from "@/sections/OurWorkSection";
import clsx from "clsx";
import { QuoteIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TitleBadge } from "./TitleBadge";

export const WorkCarousel = ({ data }: { data: WorkItem[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);
  const [count, setCount] = useState(data.length ?? 0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="w-full">
      <Carousel setApi={setApi} className="w-full" opts={{ loop: true }}>
        <CarouselContent>
          {data.map((item, index) => (
            <CarouselItem key={index}>
              <div
                className={clsx(
                  "p-5 xl:p-8 flex flex-col lg:grid lg:grid-cols-2 lg:gap-x-6 rounded-xl",
                  {
                    "bg-[#E9ECF2]": index % 2 === 0,
                    "bg-[#28282C]": index % 2 !== 0,
                  }
                )}
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden rounded-[10px]">
                  <Image
                    className="object-cover"
                    alt={item.title}
                    src={item.img}
                    fill
                  />
                </div>

                {/* Title + Subtitle */}
                <div className="flex flex-col justify-center mt-4 lg:mt-0 gap-6">
                  <h1
                    className={clsx("text-[32px] font-medium", {
                      "text-[#28282C]": index % 2 === 0,
                      "text-white": index % 2 !== 0,
                    })}
                  >
                    {item.title}
                  </h1>
                  <p
                    className={clsx("text-base", {
                      "text-[#28282C]": index % 2 === 0,
                      "text-white": index % 2 !== 0,
                    })}
                  >
                    {item.subtitle}
                  </p>

                  <div className="w-full gap-[15px] flex">
                    <TitleBadge
                      className="bg-[#28282C] py-2 px-3 font-semibold text-base rounded-3xl"
                      title={item.badge.category}
                    />
                    <TitleBadge title={item.badge.duration} />
                  </div>
                </div>

                {/* Customer → Mobile */}
                <div className="flex xl:hidden items-start gap-2 mt-4 lg:col-span-2">
                  <QuoteIcon
                    fill={index % 2 === 0 ? "#28282C" : "white"}
                    className={clsx("size-6 flex-shrink-0", {
                      "text-(--black-primary)": index % 2 === 0,
                      "text-white": index % 2 !== 0,
                    })}
                  />
                  <div className="gap-4 flex flex-col">
                    <p
                      className={clsx("text-base sm:text-lg", {
                        "text-[#28282C]": index % 2 === 0,
                        "text-white": index % 2 !== 0,
                      })}
                    >
                      {item.customer.quote}
                    </p>

                    {/* Customer Profile */}
                    <div className="gap-4 flex items-center">
                      <div className="relative w-[50px] h-[50px] aspect-square rounded-full overflow-hidden">
                        <Image
                          className="object-cover"
                          src={item.customer.avatar}
                          alt={item.customer.name}
                          fill
                        />
                      </div>

                      <p
                        className={clsx("text-base", {
                          "text-[#28282C]": index % 2 === 0,
                          "text-white": index % 2 !== 0,
                        })}
                      >
                        {item.customer.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="mt-4 flex items-center justify-center gap-2">
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={cn("h-3.5 w-3.5 rounded-full", {
              "bg-(--black-primary)": current === index + 1,
              "bg-(--black-primary)/50": current !== index + 1,
            })}
          />
        ))}
      </div>
    </div>
  );
};
