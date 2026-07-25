"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

type Status = "idle" | "submitting" | "success" | "error";

const contactItems = [
  { icon: Mail, label: "Email", value: siteConfig.links.email, href: `mailto:${siteConfig.links.email}` },
  { icon: Github, label: "GitHub", value: "github.com/Waheedulislam", href: siteConfig.links.github },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/waheedul-islam", href: siteConfig.links.linkedin },
  { icon: MapPin, label: "Location", value: siteConfig.location, href: undefined },
];

export function Contact() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    const nextErrors: Record<string, string> = {};
    if (!name) nextErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email.";
    if (!message || message.length < 10) nextErrors.message = "Message should be at least 10 characters.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    // TODO(Waheedul): wire this to a real endpoint (Resend, Formspree, your own API route, etc.)
    // Currently simulates a submission so the UX is complete and ready to connect.
    setTimeout(() => {
      setStatus("success");
      e.currentTarget?.reset();
    }, 900);
  }

  return (
    <section id="contact" className="py-24">
      <div className="container-px grid gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-eyebrow">Contact</div>
          <h2 className="text-3xl font-bold tracking-tight">Let&apos;s Build Something Great Together</h2>
          <p className="mt-4 text-muted-foreground">
            I&apos;m always interested in Frontend, Backend, Full Stack, Internship, Freelance, and
            exciting software engineering opportunities.
          </p>

          <ul className="mt-8 space-y-2">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-center gap-3 rounded-md border border-border p-4 transition-colors hover:bg-muted">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-md bg-accent/10 text-accent">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              );
              return (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">{content}</a>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-xl border border-border p-6"
        >
          {status === "success" ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <CheckCircle2 className="text-accent" size={32} />
              <p className="font-semibold">Message sent</p>
              <p className="text-sm text-muted-foreground">Thanks for reaching out — I&apos;ll reply within a day.</p>
              <Button variant="outline" size="sm" onClick={() => setStatus("idle")} type="button">
                Send another
              </Button>
            </div>
          ) : (
            <>
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Full Name</label>
                <input id="name" name="name" type="text" autoComplete="name"
                  className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
                {errors.name && <p id="name-error" className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email Address</label>
                <input id="email" name="email" type="email" autoComplete="email"
                  className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                {errors.email && <p id="email-error" className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">Subject</label>
                <input id="subject" name="subject" type="text"
                  className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent" />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={4}
                  className="w-full resize-y rounded-md border border-border bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
                {errors.message && <p id="message-error" className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>
              <Button type="submit" variant="accent" className="w-full" disabled={status === "submitting"}>
                {status === "submitting" ? (
                  <><Loader2 size={15} className="animate-spin" />Sending…</>
                ) : (
                  "Send Message"
                )}
              </Button>
            </>
          )}
        </motion.form>
      </div>
    </section>
  );
}
