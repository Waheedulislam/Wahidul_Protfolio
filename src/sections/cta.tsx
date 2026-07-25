"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="border-b border-border py-24">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-border bg-gradient-to-br from-accent/10 via-card to-card p-10 text-center sm:p-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something amazing together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            I&apos;m currently open for {siteConfig.availability.slice(0, -1).join(", ")} and{" "}
            {siteConfig.availability[siteConfig.availability.length - 1]} opportunities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact"><Button variant="accent" size="lg">Hire Me</Button></a>
            <a href="#contact"><Button variant="outline" size="lg">Contact Me</Button></a>
            <a href={siteConfig.links.resume} target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="lg">Download Resume</Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
