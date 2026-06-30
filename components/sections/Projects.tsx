"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { projectsData, projectCategories } from "@/data/projects";
import { cn } from "@/lib/utils";

export function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projectsData : projectsData.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Projects"
          title="Featured Projects"
          description="Selected security and infrastructure projects, from detection pipelines to offensive tooling."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={cn(
                "font-mono-tech rounded-full border px-4 py-1.5 text-xs transition-colors",
                active === category
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border-color text-muted hover:border-accent/50 hover:text-accent"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, i) => (
            <Reveal key={project.id} delay={(i % 3) * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
