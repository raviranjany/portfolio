import Hero from "@/components/Hero";
import AboutPreview from "@/components/AboutPreview";
import Projects from "@/components/Projects";
import TechStackPreview from "@/components/TechStackPreview";
import Experience from "@/components/Experience";

import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/", "Full Stack Developer", "Raviranjan Kumar builds web applications with React, Next.js and Node.js. Explore his projects, professional experience and resume.");

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <Projects />
      <Experience />
      <TechStackPreview />
    </main>
  );
}
