import AboutSection from "@/components/about-section";
import CtaSection from "@/components/cta-section";
import HeroSection from "@/components/hero-section";
import ProductsSection from "@/components/products-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
