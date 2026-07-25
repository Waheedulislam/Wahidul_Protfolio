import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-px grid gap-10 py-14 lg:grid-cols-3">
        <div>
          <p className="font-mono text-sm font-semibold">
            {siteConfig.name}
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            {siteConfig.roles.join(" • ")}
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Quick links
          </p>
          <ul className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Elsewhere
          </p>
          <div className="flex gap-3">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted"
            >
              <Github size={16} />
            </Link>
            <Link
              href={siteConfig.links.linkedin}
              target="_blank"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted"
            >
              <Linkedin size={16} />
            </Link>
            <Link
              href={`mailto:${siteConfig.links.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted"
            >
              <Mail size={16} />
            </Link>
          </div>
        </div>
      </div>

      <div className="container-px flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <p>Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
      </div>
    </footer>
  );
}
