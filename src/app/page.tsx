import { Navbar } from "@/components/Navbar";
import { AboutUsSection } from "@/sections/AboutUsSection";
import { HeroSection } from "@/sections/HeroSection";
import { OurWorkSection } from "@/sections/OurWorkSection";
import { ServiceSection } from "@/sections/ServiceSection";
import { TestimonialSection } from "@/sections/TestimonialSection";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <Navbar />

      <HeroSection />

      <AboutUsSection />

      <ServiceSection />

      <OurWorkSection />

      <TestimonialSection />
    </div>
  );
}
