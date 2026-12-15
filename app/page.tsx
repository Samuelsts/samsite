import type { Metadata } from "next";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ToolsMarquee } from "@/components/sections/ToolsMarquee";
import { HomeStory } from "@/components/sections/HomeStory";
import { HomeAbout } from "@/components/sections/HomeAbout";
import { HowIWork } from "@/components/sections/HowIWork";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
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
        <ToolsMarquee />
        <HomeStory />
        <HomeAbout />
        <HowIWork />
        <ProjectsPreview />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
