"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

const TERMINAL_LINES = [
  { key: '"name"', value: `"${siteConfig.name}"` },
];

function useRotatingRole(roles: readonly string[], intervalMs = 2200) {
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), intervalMs);
    return () => clearInterval(id);
  }, [roles, intervalMs]);
  return roles[index];
}

export function Hero() {
  const role = useRotatingRole(siteConfig.roles);

  return (
    <section id="home" className="border-b border-border">
      <div className="container-px grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-4 font-mono text-sm text-accent">Hi, I&apos;m</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <div className="mt-3 h-8 font-mono text-lg text-muted-foreground sm:text-xl">
            <span key={role} className="inline-block animate-fade-up">
              {role}
            </span>
            <span className="ml-1 inline-block w-[2px] animate-blink bg-accent align-middle" style={{height: '1.1em'}} />
          </div>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            {siteConfig.headline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={siteConfig.links.resume} target="_blank" rel="noopener noreferrer">
              <Button variant="accent" size="lg">Download Resume</Button>
            </a>
            <a href="#projects">
              <Button variant="outline" size="lg">View Projects</Button>
            </a>
            <a href="#contact">
              <Button variant="ghost" size="lg">Hire Me</Button>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-border hover:bg-muted">
              <Github size={17} />
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-border hover:bg-muted">
              <Linkedin size={17} />
            </a>
            <a href={`mailto:${siteConfig.links.email}`} aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-border hover:bg-muted">
              <Mail size={17} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="overflow-hidden rounded-xl border border-border bg-card shadow-lg"
        >
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
            <span className="ml-2 font-mono text-xs text-muted-foreground">profile.json</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
<code>{`{
  "name": "${siteConfig.name}",
  "role": [
    ${siteConfig.roles.map((r) => `"${r}"`).join(",\n    ")}
  ],
  "stack": [
    "React", "Next.js", "Node.js",
    "Express", "MongoDB", "PostgreSQL",
    "Prisma"
  ],
  "status": "Open to Work"
}`}</code>
          </pre>
        </motion.div>
      </div>
    </section>
  );
}
