import { Navbar } from "@/components/Navbar";
import { AboutUsSection } from "@/sections/AboutUsSection";
import { FaqSection } from "@/sections/FaqSection";
import { Footer } from "@/sections/Footer";
import { ContactSection } from "@/sections/ContactSection";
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

      <FaqSection />

      <ContactSection />

      <Footer />
    </div>
  );
}
