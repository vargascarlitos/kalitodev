"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import TimelineCard from "@/components/ui/TimelineCard";
import TimelinePhoneMockup from "@/components/ui/TimelinePhoneMockup";
import { experiences } from "@/lib/data";
import { SECTION_IDS } from "@/lib/constants";

export default function ExperienceSection() {
  return (
    <section id={SECTION_IDS.experience} className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Trayectoria Profesional"
          subtitle="Mas de 7 anos construyendo soluciones mobile y fintech de alto impacto"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Center line (desktop) */}
          <div className="timeline-line absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 lg:block" />

          {/* Left line (mobile) */}
          <div className="timeline-line absolute left-3 top-0 h-full w-0.5 lg:hidden" />

          <div className="relative space-y-8 pl-10 lg:pl-0">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;

              return (
                <div key={exp.id}>
                  {/* Mobile layout: just the card */}
                  <div className="lg:hidden">
                    <TimelineCard
                      experience={exp}
                      index={i}
                      isLeft={false}
                    />
                  </div>

                  {/* Desktop layout: card + timeline dot + phone */}
                  <div className="hidden lg:grid lg:grid-cols-[1fr_16px_1fr] lg:items-center">
                    {/* Left column */}
                    <div className={isLeft ? "" : "flex justify-center"}>
                      {isLeft ? (
                        <TimelineCard
                          experience={exp}
                          index={i}
                          isLeft={true}
                        />
                      ) : (
                        <TimelinePhoneMockup
                          mockupScreens={exp.mockupScreens}
                          isLeft={false}
                          index={i}
                        />
                      )}
                    </div>

                    {/* Center timeline dot */}
                    <div className="flex justify-center">
                      <div className="h-4 w-4 rounded-full border-2 border-primary bg-background" />
                    </div>

                    {/* Right column */}
                    <div className={!isLeft ? "" : "flex justify-center"}>
                      {!isLeft ? (
                        <TimelineCard
                          experience={exp}
                          index={i}
                          isLeft={false}
                        />
                      ) : (
                        <TimelinePhoneMockup
                          mockupScreens={exp.mockupScreens}
                          isLeft={true}
                          index={i}
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
