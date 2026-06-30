import Link from "next/link";
import { Code2, Briefcase, Mail, ShieldHalf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { navLinks, socialLinks } from "@/data/site";

const iconMap = { Code2, Briefcase, Mail };

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-color bg-surface/40">
      <Container className="py-12">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row">
          <div className="max-w-xs">
            <Link href="#hero" className="flex items-center gap-2 font-mono-tech text-sm font-semibold text-foreground">
              <ShieldHalf size={18} className="text-accent" />
              YOUR_NAME<span className="text-accent">.sec</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Cyber Security Analyst & DevSecOps Engineer building resilient, well-monitored systems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {navLinks.slice(0, 9).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-3">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.icon as keyof typeof iconMap];
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-border-color text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={16} />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border-color pt-6 text-xs text-muted-2 sm:flex-row sm:items-center">
          <p>© {year} YOUR_NAME. All rights reserved.</p>
          <p className="font-mono-tech">Built with Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </Container>
    </footer>
  );
}
