"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import TechTag from "@/components/ui/TechTag";
import { projects, projectCategories } from "@/lib/data";
import { SECTION_IDS } from "@/lib/constants";
import type { ProjectCategory } from "@/lib/types";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("todos");

  const filtered = projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section id={SECTION_IDS.projects} className="relative py-20 lg:py-32">
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Proyectos Destacados"
          subtitle="Soluciones tecnologicas que transforman la experiencia financiera digital"
        />

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeFilter === cat.value
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "border border-border bg-card text-text-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="hover-glow group overflow-hidden rounded-2xl border border-border bg-card"
              >
                {/* Gradient image placeholder */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
                >
                  <span className="text-3xl font-bold text-white/20 transition-transform group-hover:scale-110">
                    {project.title}
                  </span>
                  <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <TechTag key={tag} label={tag} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
