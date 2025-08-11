import { MenuItem } from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

const menus: MenuItem[] = [
  { id: 1, name: "About Us", link: "#about" },
  { id: 2, name: "Testimonials", link: "#testimonial" },
  { id: 3, name: "Our work", link: "#our-work" },
  { id: 4, name: "FAQs", link: "#faq" },
  { id: 5, name: "Services", link: "#service" },
  { id: 6, name: "Contact", link: "#contact" },
];

export const Footer = () => {
  return (
    <footer className="w-full mt-4">
      <div className="w-full max-w-7xl mx-auto px-5">
        <div className="w-full gap-10 py-15 px-5 lg:py-20 lg:px-5 xl:px-20 flex flex-col bg-(--black-primary) rounded-t-xl">
          {/* Wrap Content */}
          <div className="w-full gap-10 flex flex-col lg:flex-row justify-start lg:justify-between">
            {/* Logo */}
            <Link
              href={`${process.env.NEXT_PUBLIC_FE_URL}`}
              className="gap-[5px] flex flex-3"
            >
              <div className="relative w-8 h-8 aspect-square">
                <Image src={"/images/logo.svg"} alt="Logo" fill />
              </div>

              <p className="text-[23.2px] font-medium text-white">
                LifetimeArt
              </p>
            </Link>

            {/* Menu Footer */}
            <div className="gap-[17px] flex flex-1 flex-col">
              <p className="text-2xl text-white font-medium">Quick links</p>

              <div className="grid grid-cols-2 gap-[13px]">
                {menus.map((item) => (
                  <Link
                    href={item.link}
                    key={item.id}
                    className="text-[#D0D1DB] font-normal text-lg cursor-pointer"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-b border-[#D0D1DB]/10" />

          {/* Copyright */}
          <p className="flex flex-1 text-lg font-semibold text-white">
            © 2025 LifetimeArt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
