import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutContent from "@/components/AboutContent";
import Philosophy from "@/components/Philosophy";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Pt.ReFer adalah perusahaan pengembangan teknologi yang membantu bisnis melalui website, aplikasi mobile, desain UI/UX, dan infrastruktur jaringan.",
};

export default function TentangPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutContent />
        <Philosophy />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
