"use client";

import { motion } from "framer-motion";
import TechTag from "./TechTag";
import type { Experience } from "@/lib/types";

interface TimelineCardProps {
  experience: Experience;
  index: number;
  isLeft: boolean;
}

export default function TimelineCard({ experience, index, isLeft }: TimelineCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative w-full ${isLeft ? "lg:text-right" : ""}`}
    >
      {/* Mobile dot */}
      <div className="absolute -left-[25px] top-2 h-3 w-3 rounded-full border-2 border-primary bg-background lg:hidden" />

      <div className="hover-glow w-full rounded-2xl border border-border bg-card p-6 transition-all">
        <span className="text-sm font-medium text-primary">{experience.period}</span>
        <h3 className="mt-1 font-heading text-lg font-bold text-text-primary">
          {experience.company}
        </h3>
        <p className="text-sm font-medium text-text-secondary">{experience.role}</p>
        <p className="mt-3 text-sm text-text-muted">{experience.description}</p>

        {/* Metrics */}
        <div className={`mt-4 flex gap-6 ${isLeft ? "lg:justify-end" : ""}`}>
          {experience.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="font-heading text-xl font-bold text-primary">
                {metric.value}
              </div>
              <div className="text-xs text-text-muted">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className={`mt-4 flex flex-wrap gap-2 ${isLeft ? "lg:justify-end" : ""}`}>
          {experience.tags.map((tag) => (
            <TechTag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
