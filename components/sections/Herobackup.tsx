"use client";

import { Download, Code2, Briefcase, ChevronDown, Terminal } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { heroData } from "@/data/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="grid-pattern absolute inset-0 -z-10" />

      <Container className="relative grid gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="font-mono-tech mb-6 inline-flex items-center gap-2 rounded-full border border-border-color bg-surface px-3 py-1.5 text-xs text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Available for security engineering roles
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {heroData.name}
          </h1>
          <p className="mt-3 text-xl font-medium text-gradient sm:text-2xl">
            {heroData.title}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            {heroData.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={heroData.resumeUrl} icon={Download} target="_blank">
              Download Resume
            </Button>
            <Button href={heroData.github} variant="secondary" icon={Code2} target="_blank">
              GitHub
            </Button>
            <Button href={heroData.linkedin} variant="secondary" icon={Briefcase} target="_blank">
              LinkedIn
            </Button>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -inset-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 blur-2xl" />
          <div className="relative rounded-xl border border-border-color bg-surface shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border-color px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-danger/70" />
              <span className="h-3 w-3 rounded-full bg-warning/70" />
              <span className="h-3 w-3 rounded-full bg-success/70" />
              <span className="font-mono-tech ml-2 flex items-center gap-1.5 text-xs text-muted-2">
                <Terminal size={12} /> security-status.sh
              </span>
            </div>
            <div className="font-mono-tech space-y-2.5 px-5 py-6 text-[13px] leading-relaxed">
              <p className="text-muted-2">$ whoami</p>
              <p className="text-accent">security_analyst &amp; devsecops_engineer</p>
              <p className="mt-3 text-muted-2">$ scan --target infrastructure</p>
              <p className="text-success">✓ vulnerabilities patched: 142/142</p>
              <p className="text-success">✓ pipelines hardened: 18/18</p>
              <p className="text-warning">⚠ pending review: 2</p>
              <p className="mt-3 text-muted-2">$ uptime --confidence</p>
              <p className="text-foreground">99.98% · always watching</p>
              <p className="mt-3 flex items-center gap-1.5 text-muted-2">
                $ <span className="h-4 w-2 animate-pulse bg-accent/70" />
              </p>
            </div>
          </div>
        </div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-2 transition-colors hover:text-accent"
      >
        <ChevronDown className="animate-bounce" size={24} />
      </a>
    </section>
  );
}
