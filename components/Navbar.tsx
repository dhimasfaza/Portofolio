"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ShieldHalf, ArrowRight } from "lucide-react";

import { navLinks } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-5 z-50">
      <Container>
        <div
          className={`transition-all duration-300 rounded-full border px-6 h-16 flex items-center justify-between backdrop-blur-xl ${
            scrolled
              ? "bg-background/85 border-border-color shadow-xl"
              : "bg-background/50 border-transparent"
          }`}
        >
          {/* Logo */}

          <Link
            href="#hero"
            className="flex items-center gap-3 font-semibold"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
              <ShieldHalf size={18} />
            </div>

            <div className="leading-tight">
              <p className="text-sm font-bold tracking-wide">
                Dhimas Faza Wicaksana
              </p>

              <p className="text-[11px] text-muted">
                DevSecOps Engineer
              </p>
            </div>
          </Link>

          {/* Desktop */}

          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm text-muted transition hover:text-primary after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right */}

          <div className="hidden xl:block">
            <Button
              href="#contact"
              icon={ArrowRight}
            >
              Let's Talk
            </Button>
          </div>

          {/* Mobile */}

          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}

        {open && (
          <div className="mt-3 rounded-2xl border border-border-color bg-background/95 backdrop-blur-xl p-4 shadow-xl xl:hidden">

            <div className="flex flex-col gap-2">

              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm transition hover:bg-primary/10 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}

              <Button
                href="#contact"
                className="mt-2 w-full"
              >
                Let's Talk
              </Button>

            </div>
          </div>
        )}
      </Container>
    </header>
  );
}