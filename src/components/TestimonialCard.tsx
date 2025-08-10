import { TestimonialItem } from "@/sections/TestimonialSection";
import { StarIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import Image from "next/image";

export const TestimonialCard = ({ data }: { data: TestimonialItem }) => {
  return (
    <div
      className={clsx(
        "w-80 h-80 aspect-square p-6 md:p-8 flex flex-col rounded-lg justify-between border",
        "odd:border-[#E6E6E6] odd:bg-[#E9ECF2]",
        "even:border-[#E6E6E6] even:bg-[#FAFAFA]"
      )}
    >
      <div className="w-full flex flex-col gap-4">
        <div
          className="w-full gap-1 flex"
          aria-label={`${data.star} star rating`}
        >
          {Array.from({ length: data.star }).map((_, index) => (
            <StarIcon key={index} className="size-5 text-(--black-primary)" />
          ))}
        </div>
        <p className="text-sm md:text-base text-(--black-primary)">
          {data.quote}
        </p>
      </div>
      <div className="w-full gap-4 flex items-center">
        <div className="relative w-[50px] h-[50px] aspect-square rounded-full overflow-hidden">
          <Image
            className="object-cover"
            src={data.avatar}
            alt={data.name}
            fill
          />
        </div>
        <p className="text-sm md:text-base text-(--black-primary)">
          {data.name}
        </p>
      </div>
    </div>
  );
};
