"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, FolderGit2 } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const filters = ["All", "Frontend", "Backend", "Full Stack", "API", "Dashboard"] as const;

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-4 p-6">
        <div>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 5).map((t) => (
              <span key={t} className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
          <h3 className="mt-3 text-xl font-semibold">{project.name}</h3>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">{project.shortDescription}</p>
        </div>
        <div className="flex gap-2">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm"><ExternalLink size={14} />Live Demo</Button>
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm"><Github size={14} />Code</Button>
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full border-t border-border px-6 py-3 text-left text-sm font-medium text-accent hover:bg-muted"
        aria-expanded={open}
      >
        {open ? "Hide case study" : "View case study"}
      </button>

      {open && (
        <div className="grid gap-6 border-t border-border p-6 sm:grid-cols-2">
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-accent">Problem Statement</p>
            <p className="text-sm text-muted-foreground">{project.problem}</p>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-accent">Solution</p>
            <p className="text-sm text-muted-foreground">{project.solution}</p>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-accent">Key Features</p>
            <ul className="list-inside list-disc text-sm text-muted-foreground">
              {project.keyFeatures.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-accent">Tech Stack</p>
            <p className="text-sm text-muted-foreground">{project.techStack.join(", ")}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-accent">Architecture Overview</p>
            <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs text-muted-foreground">{project.architecture}</pre>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-accent">Challenges Faced</p>
            <p className="text-sm text-muted-foreground">{project.challenges}</p>
          </div>
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-wide text-accent">Lessons Learned</p>
            <p className="text-sm text-muted-foreground">{project.lessonsLearned}</p>
          </div>
        </div>
      )}
    </Card>
  );
}

export function Projects() {
  const [filter, setFilter] = React.useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="border-b border-border py-24">
      <div className="container-px">
        <div className="mb-10 max-w-xl">
          <div className="section-eyebrow">Featured Work</div>
          <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
          <p className="mt-3 text-muted-foreground">
            Real systems, broken down the way I&apos;d walk a hiring manager through them.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border text-muted-foreground hover:bg-muted"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-20 text-center"
          >
            <FolderGit2 size={28} className="text-muted-foreground" />
            <p className="font-medium">Project case studies go here</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Add entries to <code className="font-mono">src/data/projects.ts</code> with real
              problem statements, architecture and stack for each project — nothing is
              auto-generated here.
            </p>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
