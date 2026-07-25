"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { Card } from "@/components/ui/card";

export function Skills() {
  return (
    <section id="skills" className="border-b border-border bg-muted/40 py-24">
      <div className="container-px">
        <div className="mb-14 max-w-xl">
          <div className="section-eyebrow">Tech Stack</div>
          <h2 className="text-3xl font-bold tracking-tight">Skills &amp; Tools</h2>
          <p className="mt-3 text-muted-foreground">
            Technologies I use to design, build and ship production applications.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Card className="h-full p-5">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/10 text-accent">
                      <Icon size={16} />
                    </span>
                    <h3 className="font-semibold">{category.title}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {category.skills.map((skill) => (
                      <li key={skill.name} className="group">
                        <p className="text-sm font-medium">{skill.name}</p>
                        <p className="text-xs text-muted-foreground">{skill.description}</p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
