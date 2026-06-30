"use client";
import Image from "next/image";
import { MapPin, GraduationCap } from "lucide-react";

import {
  Download,
  Code2,
  Mail,
  ChevronDown,
  Terminal,
  ShieldCheck,
  Award,
  FolderGit2,
  BookOpen,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { heroData } from "@/data/site";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Background */}

      <div className="absolute inset-0 -z-30 grid-pattern" />

      <div className="hero-glow absolute left-[-120px] top-24 h-72 w-72 rounded-full bg-primary/20 blur-[120px]" />

      <div className="hero-glow absolute right-[-120px] bottom-20 h-72 w-72 rounded-full bg-accent/20 blur-[120px]" />

      <Container className="relative grid items-center gap-20 py-20 lg:grid-cols-[1.15fr_0.85fr]">

        {/* ================= LEFT ================= */}

        <div>

          {/* Badge */}

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-4 py-2 text-xs font-medium text-success">

            <span className="relative flex h-2.5 w-2.5">

              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-70" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />

            </span>

            Open to Opportunities
          </div>

          {/* Name */}

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-foreground lg:text-7xl">

            Dhimas

            <br />

            <span className="text-gradient">
              Faza Wicaksana
            </span>

          </h1>

          {/* Headline */}

          <div className="mt-7 space-y-3">

            <p className="flex items-center gap-3 text-xl font-semibold">

              <ShieldCheck
                size={20}
                className="text-accent"
              />

              DevSecOps Engineer

            </p>

            <p className="flex items-center gap-3 text-xl font-semibold">

              <ShieldCheck
                size={20}
                className="text-accent"
              />

              Cybersecurity Analyst

            </p>

            <p className="flex items-center gap-3 text-xl font-semibold">

              <ShieldCheck
                size={20}
                className="text-accent"
              />

              Cloud & Linux Enthusiast

            </p>

          </div>

          {/* Description */}

          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted">

            Passionate about building secure software delivery pipelines,
            strengthening cloud infrastructure, and improving system reliability
            through DevSecOps and Site Reliability Engineering practices.
            Experienced in security automation, CI/CD, vulnerability assessment,
            Linux administration, and cloud-native technologies.

          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Button
              href={heroData.resumeUrl}
              icon={Download}
              target="_blank"
            >
              Download Resume
            </Button>

            <Button
              href="#projects"
              variant="secondary"
              icon={FolderGit2}
            >
              View Projects
            </Button>

            <Button
              href="#contact"
              variant="ghost"
              icon={Mail}
            >
              Contact Me
            </Button>

          </div>

          {/* Statistics */}

          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">

            <div className="rounded-2xl border border-border-color bg-surface/70 p-5 backdrop-blur">

              <FolderGit2 className="mb-3 text-primary" />

              <h3 className="text-3xl font-bold text-foreground">
                10+
              </h3>

              <p className="mt-1 text-sm text-muted">
                Projects
              </p>

            </div>

            <div className="rounded-2xl border border-border-color bg-surface/70 p-5 backdrop-blur">

              <Award className="mb-3 text-accent" />

              <h3 className="text-3xl font-bold text-foreground">
                10+
              </h3>

              <p className="mt-1 text-sm text-muted">
                Certifications
              </p>

            </div>
            <div className="rounded-2xl border border-border-color bg-surface/70 p-5 backdrop-blur">

              <BookOpen className="mb-3 text-success" />

              <h3 className="text-3xl font-bold text-foreground">
                1
              </h3>

              <p className="mt-1 text-sm text-muted">
                Publication
              </p>

            </div>

            <div className="rounded-2xl border border-border-color bg-surface/70 p-5 backdrop-blur">

              <ShieldCheck className="mb-3 text-warning" />

              <h3 className="text-3xl font-bold text-foreground">
                3+
              </h3>

              <p className="mt-1 text-sm text-muted">
                Years Learning
              </p>

            </div>

          </div>

        </div>

        {/* ================= RIGHT ================= */}

<div className="relative hidden lg:block">

  <div className="space-y-8">

    {/* ================= Identity Card ================= */}

    <div className="group relative overflow-hidden rounded-3xl border border-border-color bg-surface/80 p-6 shadow-2xl backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-primary/20">

      {/* Glow */}

      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />

      <div className="relative z-10">

        {/* Profile */}

        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-primary to-accent opacity-40 blur-xl" />

            <Image
              src="/images/profile.jpg"
              alt="Dhimas Faza Wicaksana"
              width={240}
              height={280}
              priority
              className="relative h-60 w-52 rounded-3xl border border-border-color object-cover shadow-xl"
            />

          </div>

        </div>

        {/* Name */}

        <div className="mt-6 text-center">

          <h3 className="text-2xl font-bold">
            Dhimas Faza Wicaksana
          </h3>

          <p className="mt-2 text-accent font-medium">
            DevSecOps Engineer
          </p>

          <p className="text-sm text-muted">
            Cybersecurity Analyst
          </p>

        </div>

        {/* Info */}

        <div className="mt-6 space-y-3 text-sm">

          <div className="flex items-center gap-3 rounded-xl bg-surface-light p-3">

            <MapPin
              size={18}
              className="text-primary"
            />

            Telkom University, Bandung, ID

          </div>

          <div className="flex items-center gap-3 rounded-xl bg-surface-light p-3">

            <GraduationCap
              size={18}
              className="text-primary"
            />

            Information Systems

          </div>

        </div>

        {/* Skills */}

        <div className="mt-6 flex flex-wrap gap-2">

          {[
            "AWS",
            "Docker",
            "Linux",
            "Kubernetes",
            "Terraform",
            "Laravel",
            "Grafana",
            "Prometheus",
          ].map((item) => (

            <span
              key={item}
              className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
              {item}
            </span>

          ))}

        </div>

        {/* Status */}

        <div className="mt-6 rounded-xl border border-success/20 bg-success/10 p-3 text-center">

          <span className="text-success font-medium">

            🟢 Open to Opportunities

          </span>

        </div>

      </div>

    </div>

    {/* ================= Terminal ================= */}

    <div className="overflow-hidden rounded-3xl border border-border-color bg-surface shadow-2xl">

      <div className="flex items-center gap-2 border-b border-border-color px-5 py-4">

        <span className="h-3 w-3 rounded-full bg-danger" />
        <span className="h-3 w-3 rounded-full bg-warning" />
        <span className="h-3 w-3 rounded-full bg-success" />

        <span className="ml-3 font-mono-tech text-xs text-muted-2">
          devsecops-terminal.sh
        </span>

      </div>

      <div className="space-y-2 px-6 py-6 font-mono-tech text-[13px] leading-7">

        <p className="text-muted-2">$ whoami</p>
        <p className="text-accent">dhimas-faza</p>

        <br />

        <p className="text-muted-2">$ kubectl get pods</p>

        <p className="text-success">inventory-api ........ Running</p>

        <p className="text-success">jenkins .............. Running</p>

        <p className="text-success">grafana .............. Running</p>

        <p className="text-success">prometheus ........... Running</p>

        <br />

        <p className="text-muted-2">$ trivy image inventory-api</p>

        <p className="text-success">Critical : 0</p>

        <p className="text-success">High : 0</p>

        <p className="text-warning">Medium : 2</p>

        <br />

        <p className="text-muted-2">$ uptime</p>

        <p className="text-foreground">99.98%</p>

        <br />

        <p className="flex items-center gap-2 text-muted-2">

          $

          <span className="h-4 w-2 animate-pulse rounded-sm bg-accent" />

        </p>

      </div>

    </div>

  </div>

</div>
      </Container>

      {/* Scroll Indicator */}

      <a
        href="#about"
        aria-label="Scroll to About"
        className="group absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border-color bg-surface/70 backdrop-blur transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary group-hover:bg-primary/10">

          <ChevronDown
            size={20}
            className="animate-bounce text-muted group-hover:text-primary"
          />

        </div>
      </a>

    </section>
  );
}