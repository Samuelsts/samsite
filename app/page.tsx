import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Services } from "@/components/sections/Services";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <HowItWorks />
        <Services />
        <ProjectsPreview />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
