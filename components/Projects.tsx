import Link from "next/link";
import { ArrowUpRight, BedDouble, House, Images, Newspaper } from "lucide-react";
import { projects, type Project } from "@/data/projects";

const covers = {
  "hotel-management": [BedDouble, "#114a86", "#122249"],
  "real-estate": [House, "#106760", "#102c3d"],
  "news-app": [Newspaper, "#663fae", "#221d4c"],
  "image-search": [Images, "#9b4261", "#371e42"],
} as const;

export function ProjectCover({ slug }: { slug: string }) {
  const [Icon, start, end] = covers[slug as keyof typeof covers] ?? covers["image-search"];
  return (
    <div aria-hidden="true" className="project-cover grid min-h-48 place-items-center rounded-2xl text-white"
      style={{ background: "radial-gradient(circle at 50% 100%, " + start + ", " + end + ")" }}>
      <div className="rounded-full border border-white/15 p-4 ring-1 ring-white/10 ring-offset-[18px] ring-offset-transparent">
        <Icon size={48} strokeWidth={1.4} />
      </div>
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.githubUrl && <a className="btn-secondary" href={project.githubUrl}>GitHub <ArrowUpRight size={16} /></a>}
      {project.liveUrl && <a className="btn-primary" href={project.liveUrl}>Live demo <ArrowUpRight size={16} /></a>}
    </>
  );
}

export default function Projects({ all = false }: { all?: boolean }) {
  const Heading = all ? "h1" : "h2";
  return (
    <section id="projects" className={all ? "pb-20 pt-32" : "section"}>
      <div className="container-custom">
        <p className="section-label">Portfolio</p>
        <Heading className="section-title">{all ? "All projects" : "Selected projects"}</Heading>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {(all ? projects : projects.slice(0, 2)).map(project => (
            <article key={project.slug} className="card reveal flex min-w-0 flex-col p-4 sm:p-6">
              <ProjectCover slug={project.slug} />
              <p className="mt-6 text-sm font-semibold text-[var(--text-muted)]">{project.category}</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">{project.title}</h3>
              <p className="mt-3 mb-5 leading-7 text-[var(--text-secondary)]">{project.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2">
                {project.technologies.map(tool => <li key={tool} className="rounded-lg bg-[var(--background-secondary)] px-3 py-2 text-xs">{tool}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link href={"/projects/" + project.slug} className="btn-secondary" aria-label={"View " + project.title}>View project <ArrowUpRight size={16} /></Link>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
        {!all && <div className="mt-10 text-center"><Link href="/projects" className="btn-primary">View all projects <ArrowUpRight size={18} /></Link></div>}
      </div>
    </section>
  );
}
