import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { MenuSection } from "@/components/sections/MenuSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { MomentGallery } from "@/components/sections/MomentGallery";
import { Branches } from "@/components/sections/Branches";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Blog } from "@/components/sections/Blog";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <WhyUs />
        <MomentGallery />
        <Branches />
        <Testimonials />
        <Faq />
        <Blog />
      </main>
      <SiteFooter />
    </>
  );
}
