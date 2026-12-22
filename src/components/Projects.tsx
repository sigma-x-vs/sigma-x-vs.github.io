import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";
import { ThreewayDemo } from "./ThreewayDemo";

// Twelve columns on a wide screen.
const spans = ["lg:col-span-7", "lg:col-span-5"];

export function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading number="03" title="Projects">
        Two projects of my own, tested and measured, and four agents I built at Jade Global as customer demos and proofs of concept.
      </SectionHeading>
      <ul className="mt-12 grid gap-4 lg:grid-cols-12">
        {projects.map((p, i) => <ProjectCard key={p.id} project={p} order={i} className={`min-w-0 ${spans[i] ?? "lg:col-span-6"}`} />)}
      </ul>
      <ThreewayDemo />
    </section>
  );
}
