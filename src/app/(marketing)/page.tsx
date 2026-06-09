import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ProductsSection from "@/components/home/ProductsSection";
import AboutSection from "@/components/home/AboutSection";
import BranchesSection from "@/components/home/BranchesSection";
import ContactSection from "@/components/home/ContactSection";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.name} - خبرة في القهوة منذ ${site.foundedYear}`,
  description:
    `شركة ${site.name} لتصنيع وطحن وتعبئة القهوة في ${site.location}. خبرة تمتد لأكثر من 25 عاماً في تحميص أجود أنواع البن العربية.`,
  openGraph: {
    title: `${site.name} - خبرة في القهوة منذ ${site.foundedYear}`,
    description:
      `شركة ${site.name} لتصنيع وطحن وتعبئة القهوة في ${site.location}.`,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <BranchesSection />
      <ContactSection />
    </>
  );
}
