"use client";

import { Bars4Icon, XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { AnimatePresence, easeOut, motion, easeInOut } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export interface MenuItem {
  id: number;
  name: string;
  link: string;
}

const navbarMenus: MenuItem[] = [
  { id: 1, name: "About", link: "#about" },
  { id: 2, name: "Services", link: "#service" },
  { id: 3, name: "Our work", link: "#our-work" },
  { id: 4, name: "FAQs", link: "#faq" },
  { id: 5, name: "Contact", link: "#contact" },
];

export const Navbar = () => {
  const router = useRouter();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('[data-section="hero"]');
      if (heroSection) {
        const heroBottom = heroSection.getBoundingClientRect().bottom;
        setIsScrolled(heroBottom <= 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInFromTop = {
    initial: { opacity: 0, y: -30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: easeOut },
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.3,
        ease: easeInOut,
      },
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: easeInOut,
      },
    },
  };

  const menuItemVariants = {
    closed: {
      opacity: 0,
      x: 50,
    },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
        ease: easeOut,
      },
    }),
  };

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuItemClick = (link: string) => {
    setIsMobileMenuOpen(false);

    const targetId = link.replace("#", "");
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const navbarHeight = 120;
      const targetPosition = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <motion.div
        className={`w-full p-2 lg:!p-0 fixed top-0 left-0 z-10`}
        {...fadeInFromTop}
      >
        <div
          className={clsx(
            "items-center justify-between py-[15px] px-5 lg:py-10 lg:px-[30px] xl:py-10 xl:px-20 gap-4 flex transition-all duration-300 ease-in-out rounded-xl lg:rounded-none",
            {
              "bg-(--black-primary) shadow-lg": isScrolled,
              "xl:bg-gradient-to-b xl:from-(--black-primary) xl:to-transparent max-xl:bg-(--black-primary)":
                !isScrolled,
            }
          )}
        >
          {/* Logo */}
          <motion.div
            className="gap-4 flex items-center cursor-pointer"
            {...fadeInFromTop}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onClick={() => router.push(`${process.env.NEXT_PUBLIC_FE_URL}`)}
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

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden">
            <button
              onClick={handleMenuToggle}
              className="p-2 -m-2 transition-transform duration-200 hover:scale-110"
              aria-label="Toggle mobile menu"
            >
              <Bars4Icon className="size-10 text-white" />
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="gap-7 hidden lg:flex">
            {navbarMenus.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuItemClick(item.link)}
                className="
                text-lg font-medium text-white cursor-pointer
                bg-gradient-to-r from-white to-white
                bg-no-repeat bg-[length:0%_2px] bg-left-bottom
                hover:bg-[length:100%_2px]
                transition-[background-size] duration-300
              "
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm lg:hidden"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <div className="flex flex-col h-full">
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between py-[30px] px-[40px]">
                <motion.div
                  className="gap-4 flex items-center"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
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

                <motion.button
                  onClick={handleMenuToggle}
                  className="p-2 -m-2 transition-transform duration-200 hover:scale-110"
                  aria-label="Close mobile menu"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <XMarkIcon className="size-10 text-white" />
                </motion.button>
              </div>

              {/* Mobile Menu Items */}
              <nav className="flex-1 px-[40px] pt-12">
                <ul className="space-y-8">
                  {navbarMenus.map((item, index) => (
                    <motion.li
                      key={item.id}
                      custom={index}
                      initial="closed"
                      animate="open"
                      variants={menuItemVariants}
                    >
                      <Link
                        href={item.link}
                        onClick={() => handleMenuItemClick(item.link)}
                        className="block text-3xl font-light text-white hover:text-gray-300 transition-colors duration-300"
                      >
                        {item.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
