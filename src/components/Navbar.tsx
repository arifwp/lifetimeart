"use client";

import { Bars4Icon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { motion, easeOut } from "framer-motion";

interface NavbarMenu {
  id: number;
  name: string;
}

const navbarMenus: NavbarMenu[] = [
  { id: 1, name: "About" },
  { id: 2, name: "Services" },
  { id: 3, name: "Our work" },
  { id: 4, name: "FAQs" },
  { id: 5, name: "Contact" },
];

export const Navbar = () => {
  // Variabel animasi biar rapi
  const fadeInFromTop = {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: easeOut },
  };

  return (
    <motion.div
      className="w-full fixed top-0 left-0 z-10 xl:bg-gradient-to-b xl:from-(--black-primary) xl:to-transparent max-xl:bg-(--black-primary)"
      {...fadeInFromTop}
    >
      <div className="max-w-7xl mx-auto items-center justify-between py-[30px] px-[40px] xl:py-20 xl:px-10 gap-4 flex">
        {/* Logo */}
        <motion.div
          className="gap-4 flex items-center"
          {...fadeInFromTop}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="relative w-8 h-8">
            <Image
              className="object-contain"
              alt="Logo lifetimeart"
              src={"/images/logo.svg"}
              fill
            />
          </div>
          <p className="text-2xl text-white font-medium">LifetimeArt</p>
        </motion.div>

        {/* Mobile Menu */}
        <div className="flex lg:hidden">
          <Bars4Icon className="size-10 text-white" />
        </div>

        {/* Desktop Menu */}
        <div className="gap-7 hidden lg:flex">
          {navbarMenus.map((item) => (
            <p
              key={item.id}
              className="
              text-lg font-medium text-white cursor-pointer
              bg-gradient-to-r from-white to-white
              bg-no-repeat bg-[length:0%_2px] bg-left-bottom
              hover:bg-[length:100%_2px]
              transition-[background-size] duration-300
            "
            >
              {item.name}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
