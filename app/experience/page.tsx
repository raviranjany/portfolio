import ExperienceHero from "@/components/experience/ExperienceHero";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/experience", "Experience", "Raviranjan Kumar’s full-stack development work at Have Faith Solutions and Clout Business Network.");

export default function ExperiencePage() {
  return <main><ExperienceHero /><ExperienceTimeline /></main>;
}
