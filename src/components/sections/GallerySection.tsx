"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";
import { SECTION_IDS } from "@/lib/constants";

export default function GallerySection() {
  return (
    <section id={SECTION_IDS.gallery} className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Trabajos Seleccionados"
          subtitle="Una seleccion de proyectos que reflejan mi experiencia en desarrollo mobile"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
