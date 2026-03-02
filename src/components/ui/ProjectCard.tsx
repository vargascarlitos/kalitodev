"use client";

import { motion } from "framer-motion";
import TechTag from "./TechTag";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="hover-glow group overflow-hidden rounded-2xl border border-border bg-card transition-all"
    >
      {/* Gradient image placeholder */}
      <div
        className={`relative h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
      >
        <span className="text-2xl font-bold text-white/20 transition-transform duration-300 group-hover:scale-110">
          {project.title}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-heading text-lg font-bold text-text-primary">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm text-text-muted line-clamp-2">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <TechTag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
