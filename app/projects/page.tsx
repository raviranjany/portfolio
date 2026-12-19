import Projects from "@/components/Projects";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/projects", "Projects", "Explore Raviranjan Kumar’s full-stack and frontend projects, from hotel bookings to image search.");

export default function ProjectsPage() {
  return <main><Projects all /></main>;
}
