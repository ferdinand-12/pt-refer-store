import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import PackagesPreview from "@/components/PackagesPreview";
import ProcessSteps from "@/components/ProcessSteps";
import WhyUs from "@/components/WhyUs";
import FAQ from "@/components/FAQ";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CategoryGrid />
        <PackagesPreview />
        <ProcessSteps />
        <WhyUs />
        <FAQ />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
