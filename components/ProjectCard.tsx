"use client";

import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "@/components/ImageLightbox";
import {
  Code2,
  ExternalLink,
  FileText,
  ChevronDown,
  FolderGit2,
  Sparkles,
  CheckCircle2,
  Lightbulb,
  Target,
  TrendingUp,
  GraduationCap,
  LayoutDashboard,
} from "lucide-react";

import { Project } from "@/types";
import { Card, Badge } from "@/components/ui/Card";

const statusTone: Record<
  Project["status"],
  "success" | "warning" | "accent" | "default"
> = {
  Completed: "success",
  "In Progress": "warning",
  Maintained: "accent",
  Archived: "default",
};

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <Card className="group overflow-hidden border border-border-color/70 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
      {/* Header */}
      <div className="flex items-start justify-between">
        <Badge tone="accent">{project.category}</Badge>
        <Badge tone={statusTone[project.status]}>{project.status}</Badge>
      </div>

      {/* Icon */}
      <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary transition-all duration-300 group-hover:scale-110">
        <FolderGit2 size={30} />
      </div>

      {/* Title */}
      <h3 className="mt-6 text-xl font-semibold text-foreground">
        {project.title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-muted">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-border-color bg-surface-light px-3 py-1 text-xs font-medium transition hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-7 flex flex-wrap gap-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-color px-4 py-2 text-sm transition hover:border-primary hover:text-primary"
          >
            <Code2 size={16} />
            GitHub
          </a>
        )}

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-color px-4 py-2 text-sm transition hover:border-primary hover:text-primary"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>
        )}

        {project.documentationUrl && (
          <a
            href={project.documentationUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-color px-4 py-2 text-sm transition hover:border-primary hover:text-primary"
          >
            <FileText size={16} />
            Documentation
          </a>
        )}
      </div>

      {/* Expand */}
      <button
        onClick={() => setOpen(!open)}
        className="mt-8 inline-flex items-center gap-2 font-medium text-primary transition hover:gap-3"
      >
        {open ? "Hide Project Details" : "Explore Project"}

        <ChevronDown
          size={16}
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Detail */}
      {open && (
        <div className="mt-8 space-y-6 border-t border-border-color pt-8">

          {/* Preview */}
{/* Preview */}
<div
  onClick={() => setPreviewOpen(true)}
  className="cursor-pointer overflow-hidden rounded-xl border border-border-color bg-surface-light group"
>
  <div className="relative aspect-video">
    <Image
      src={project.architectureDiagram}
      alt={project.title}
      fill
      className="object-cover transition duration-500 group-hover:scale-110"
    />

    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/50">
      <span className="rounded-lg border border-white/20 bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 transition duration-300 group-hover:opacity-100">
        Click to Preview
      </span>
    </div>
  </div>
</div>

          <DetailCard
            icon={Target}
            title="Objectives"
            items={project.objectives}
          />

          <DetailCard
            icon={Sparkles}
            title="Key Features"
            items={project.keyFeatures}
          />

          <DetailCard
            icon={Lightbulb}
            title="Challenges"
            items={project.challenges}
          />

          <DetailCard
            icon={TrendingUp}
            title="Impact"
            items={project.results}
          />

          <DetailCard
            icon={GraduationCap}
            title="Lessons Learned"
            items={project.lessonsLearned}
          />
        </div>
      )}
      <ImageLightbox
  open={previewOpen}
  image={project.architectureDiagram}
  title={project.title}
  onClose={() => setPreviewOpen(false)}
/>
    </Card>
  );
}

function DetailCard({
  icon: Icon,
  title,
  items,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  items: string[];
}) {
  if (!items.length) return null;

  return (
    <div className="rounded-xl border border-border-color bg-surface-light p-5">
      <h4 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
        <Icon size={18} className="text-primary" />
        {title}
      </h4>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm text-muted"
          >
            <CheckCircle2
              size={16}
              className="mt-0.5 shrink-0 text-success"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}