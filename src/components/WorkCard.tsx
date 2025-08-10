import { WorkItem } from "@/sections/OurWorkSection";
import clsx from "clsx";
import { QuoteIcon } from "lucide-react";
import Image from "next/image";
import { TitleBadge } from "./TitleBadge";

export const WorkCard = ({
  data,
  index,
}: {
  data: WorkItem;
  index: number;
}) => {
  return (
    <div
      className={clsx(
        "p-5 xl:p-8 flex flex-col md:grid md:grid-cols-2 md:gap-x-6 rounded-xl",
        {
          "bg-[#E9ECF2]": index % 2 === 0,
          "bg-(--black-primary)": index % 2 !== 0,
        }
      )}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden rounded-[10px]">
        <Image className="object-cover" alt={data.title} src={data.img} fill />
      </div>

      {/* Title + Subtitle */}
      <div className="flex flex-col justify-center mt-4 md:mt-0 gap-6">
        <h1
          className={clsx("text-[32px] font-medium", {
            "text-(--black-primary)": index % 2 === 0,
            "text-white": index % 2 !== 0,
          })}
        >
          {data.title}
        </h1>
        <p
          className={clsx("text-base", {
            "text-(--black-primary)": index % 2 === 0,
            "text-white": index % 2 !== 0,
          })}
        >
          {data.subtitle}
        </p>

        <div className="w-full gap-[15px] flex">
          <TitleBadge
            className="bg-[#28282C] py-2 px-3 font-semibold text-base rounded-3xl"
            title={data.badge.category}
          />
          <TitleBadge title={data.badge.duration} />
        </div>

        {/* Customer → Large screen */}
        <div className="hidden xl:flex xl:flex-co items-start gap-6 mt-4">
          {/* Quote */}
          <div className="flex gap-2">
            <QuoteIcon
              fill={index % 2 === 0 ? "var-(--black-primary)" : "white"}
              className={clsx("size-6 flex-shrink-0", {
                "text-(--color-primary)": index % 2 === 0,
                "text-white": index % 2 !== 0,
              })}
            />

            <div className="gap-4 flex flex-col">
              <p
                className={clsx("text-base sm:text-lg", {
                  "text-(--black-primary)": index % 2 === 0,
                  "text-white": index % 2 !== 0,
                })}
              >
                {data.customer.quote}
              </p>

              {/* Customer Profile */}
              <div className="gap-4 flex items-center">
                <div className="relative w-[50px] h-[50px] aspect-square rounded-full overflow-hidden">
                  <Image
                    className="object-cover"
                    src={data.customer.avatar}
                    alt={data.customer.name}
                    fill
                  />
                </div>

                <p
                  className={clsx("text-base", {
                    "text-(--black-primary)": index % 2 === 0,
                    "text-white": index % 2 !== 0,
                  })}
                >
                  {data.customer.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer → Mobile */}
      <div className="flex xl:hidden items-start gap-2 mt-4 md:col-span-2">
        <QuoteIcon
          fill={index % 2 === 0 ? "var-(--black-primary)" : "white"}
          className={clsx("size-6 flex-shrink-0", {
            "text-(--color-primary)": index % 2 === 0,
            "text-white": index % 2 !== 0,
          })}
        />
        <div className="gap-4 flex flex-col">
          <p
            className={clsx("text-base sm:text-lg", {
              "text-(--black-primary)": index % 2 === 0,
              "text-white": index % 2 !== 0,
            })}
          >
            {data.customer.quote}
          </p>

          {/* Customer Profile */}
          <div className="gap-4 flex items-center">
            <div className="relative w-[50px] h-[50px] aspect-square rounded-full overflow-hidden">
              <Image
                className="object-cover"
                src={data.customer.avatar}
                alt={data.customer.name}
                fill
              />
            </div>

            <p
              className={clsx("text-base", {
                "text-(--black-primary)": index % 2 === 0,
                "text-white": index % 2 !== 0,
              })}
            >
              {data.customer.name}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
