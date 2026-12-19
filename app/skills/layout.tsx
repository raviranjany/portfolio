import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/skills", "Skills", "Explore Raviranjan Kumar’s frontend, backend, database and deployment skills.");

export default function SkillsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
