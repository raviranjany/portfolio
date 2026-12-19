import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCover, ProjectLinks } from "@/components/Projects";
import { projects } from "@/data/projects";
import { pageMeta } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return pageMeta("/projects/" + project.slug, project.title, project.description);
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  return (
    <main className="enter-page mx-auto max-w-4xl px-5 pt-32 pb-20">
      <Link className="section-label" href="/projects">← All projects</Link>
      <h1 className="section-title">{project.title}</h1>
      <p className="section-description">{project.description}</p>
      <div className="my-8"><ProjectCover slug={project.slug} /></div>
      <div className="grid gap-8 sm:grid-cols-[2fr_1fr]">
        <section>
          <h2 className="text-2xl font-bold">How it works</h2>
          {project.features.map(([name, detail]) => (
            <div key={name} className="mt-6">
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-2 leading-7 text-[var(--text-secondary)]">{detail}</p>
            </div>
          ))}
        </section>
        <section>
          <h2 className="text-2xl font-bold">Built with</h2>
          <ul className="mt-5 space-y-2 text-[var(--text-secondary)]">{project.technologies.map(tool => <li key={tool}>{tool}</li>)}</ul>
        </section>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <ProjectLinks project={project} />
        <Link href="/contact" className="btn-secondary">Ask about this project</Link>
      </div>
    </main>
  );
}
