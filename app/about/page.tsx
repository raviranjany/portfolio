import Link from "next/link";
import About from "@/components/About";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(
  "/about",
  "About",
  "Get to know Raviranjan Kumar, his background in computer applications and how he builds full-stack web products."
);

export default function AboutPage() {
  return (
    <main>
      <About />
      <nav aria-label="Explore my work" className="container-custom flex flex-wrap justify-center gap-3 py-12">
        <Link href="/experience" className="btn-secondary">My experience</Link>
        <Link href="/projects" className="btn-primary">Explore projects</Link>
      </nav>
    </main>
  );
}
