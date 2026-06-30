import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";

import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Research } from "@/components/sections/Research";
import { Certifications } from "@/components/sections/Certifications";
import { Achievements } from "@/components/sections/Achievements";
import { GithubHighlights } from "@/components/sections/GithubHighlights";
import { Resume } from "@/components/sections/Resume";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main className="flex-1 overflow-hidden">

        {/* Hero */}
        <Hero />

        {/* About + Quick Navigation */}
        <About />

        {/* Featured Projects */}
        <Projects />

        {/* Technical Skills */}
        <Skills />

        {/* Professional Experience */}
        <Experience />

        {/* Research & Publications */}
        <Research />

        {/* Certifications */}
        <Certifications />

        {/* Achievements */}
        <Achievements />

        {/* Github Statistics */}
        <GithubHighlights />

        {/* Resume */}
        <Resume />

        {/* Contact */}
        <Contact />

      </main>

      <Footer />
      <BackToTop />
    </>
  );
}