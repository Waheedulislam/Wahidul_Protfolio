"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/timeline";

export function Experience() {
  return (
    <section id="experience" className="border-b border-border bg-muted/40 py-24">
      <div className="container-px">
        <div className="mb-14 max-w-xl">
          <div className="section-eyebrow">Experience</div>
          <h2 className="text-3xl font-bold tracking-tight">What I&apos;ve built &amp; learned</h2>
          <p className="mt-3 text-muted-foreground">
            Real projects, collaboration and continuous learning — not a list of job titles.
          </p>
        </div>

        <ol className="relative border-l border-border pl-8">
          {timeline.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="relative pb-12 last:pb-0"
            >
              <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent" />
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{item.description}</p>
              {item.tags && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span key={t} className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
