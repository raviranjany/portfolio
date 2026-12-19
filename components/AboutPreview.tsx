import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experience";

export default function AboutPreview() {
  const current = experiences.find(role => role.current);

  return (
    <section id="about" aria-labelledby="about-heading" className="border-y border-[var(--border)] bg-[var(--background-secondary)]">
      <div className="container-custom reveal flex flex-col items-start gap-6 px-3 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <h2 id="about-heading" className="section-label">About me</h2>
          <p className="text-xl font-medium leading-relaxed tracking-tight sm:text-2xl">
            I’m Raviranjan, a full-stack developer{current && <> at <strong className="gradient-text">{current.company}</strong> in {current.location}</>}.{" "}
            I enjoy working on both sides of a feature, from the first screen a user sees to the API behind it.
          </p>
        </div>
        <Link className="btn-secondary shrink-0" href="/about">
          More about me <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
