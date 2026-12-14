import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PackagesPageHeader from "@/components/PackagesPageHeader";
import PackagesBrowser from "@/components/PackagesBrowser";
import CustomRequest from "@/components/CustomRequest";
import ProcessSteps from "@/components/ProcessSteps";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Paket & Harga",
  description:
    "Daftar paket pembuatan website, aplikasi mobile, desain UI/UX, dan networking dari Pt.ReFer, atau ajukan paket custom.",
};

export default function PaketPage() {
  return (
    <>
      <Navbar />
      <main>
        <PackagesPageHeader />
        <section className="pb-16 md:pb-24">
          <div className="container-max">
            <Suspense fallback={null}>
              <PackagesBrowser />
            </Suspense>
          </div>
        </section>
        <CustomRequest />
        <ProcessSteps />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
