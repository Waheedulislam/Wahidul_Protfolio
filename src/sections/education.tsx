"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { siteConfig } from "@/data/site";
import { learning } from "@/data/skills";
import { Card } from "@/components/ui/card";

export function Education() {
  return (
    <section id="education" className="border-b border-border py-24">
      <div className="container-px grid gap-14 lg:grid-cols-2">
        <div>
          <div className="section-eyebrow">Education</div>
          <h2 className="text-3xl font-bold tracking-tight">Academic background</h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="mt-8"
          >
            <Card className="p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-md bg-accent/10 text-accent">
                  <GraduationCap size={18} />
                </span>
                <div>
                  <h3 className="font-semibold">{siteConfig.education.degree}</h3>
                  <p className="text-sm text-muted-foreground">{siteConfig.education.department}</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.education.school}</p>
                </div>
              </div>
              <div className="mt-5 border-t border-border pt-5">
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Relevant coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {siteConfig.education.coursework.map((c) => (
                    <span key={c} className="rounded border border-border px-2.5 py-1 text-xs text-muted-foreground">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        <div>
          <div className="section-eyebrow">Certifications</div>
          <h2 className="text-3xl font-bold tracking-tight">Currently learning</h2>
          <p className="mt-3 text-muted-foreground">
            No certificates listed yet — here&apos;s what&apos;s actively in progress instead.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {learning.map((item) => (
              <span key={item} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
