import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <div className="w-full bg-(--black-primary) ">
      <div className="max-w-7xl mx-auto h-[100dvh] pl-5 pr-5 pb-5 py-[96px] xl:py-20 xl:px-8 gap-4 flex relative">
        {/* Title Text */}
        <div className="h-full p-10 gap-6 flex flex-1 flex-col justify-end xl:justify-center absolute left-0 top-0 z-[1] xl:static xl:z-0">
          {/* Badge Available for work  */}
          <div className="w-fit py-2 px-4 gap-4 flex rounded-full bg-[#28282C] items-center">
            {/* Circle */}
            <div className="w-4 h-4 rounded-full bg-white/60 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>

            {/* Text */}
            <p className="text-white text-sm">Available for work</p>
          </div>

          <h1 className="text-[40px] sm:text-[56px]  text-white font-medium">
            Your trusted partner for quality home improvement
          </h1>

          <h3 className="max-w-120 flex text-white text-base/8 sm:text-[20px]">
            LifetimeArt delivers expert home improvements, creating beautiful
            and functional spaces with quality craftsmanship.
          </h3>

          <div className="w-fit py-4 px-[10px] gap-4 backdrop-blur-xs bg-white/10 flex items-center rounded-full cursor-pointer">
            <p className="text-base text-white">Work with us</p>

            <div className="p-2 bg-white rounded-full">
              <ArrowUpRightIcon className="size-4 text-(--black-primary)" />
            </div>
          </div>
        </div>

        {/* Overlay & Image */}
        <div className="flex flex-1 z-0 relative">
          {/* Image */}
          <div className="relative w-full h-full object-cover rounded-2xl overflow-hidden">
            <Image
              className="object-cover"
              alt="Hero image"
              src={"/images/hero-image.svg"}
              fill
            />
          </div>

          <div className="w-full h-full bg-(--black-primary)/80 absolute top-0 left-0 xl:hidden" />
        </div>
      </div>
    </div>
  );
};
