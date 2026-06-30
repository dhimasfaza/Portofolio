import { GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Card";
import { mentoringData } from "@/data/mentoring";

export function Mentoring() {
  return (
    <section id="mentoring" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Teaching"
          title="Teaching & Mentoring"
          description="Sharing what I've learned with the next generation of security practitioners."
        />

        <div className="relative">
          <div className="absolute left-[18px] top-2 bottom-2 w-px bg-border-color sm:left-[22px]" />
          <div className="space-y-8">
            {mentoringData.map((item, i) => (
              <Reveal key={item.id} delay={i * 80}>
                <div className="relative pl-12 sm:pl-16">
                  <div className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-surface text-accent sm:h-11 sm:w-11">
                    <GraduationCap size={16} />
                  </div>
                  <div className="rounded-lg border border-border-color bg-surface p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold text-foreground">{item.position}</h3>
                        <p className="text-sm text-accent">{item.institution}</p>
                      </div>
                      <span className="font-mono-tech whitespace-nowrap rounded border border-border-color bg-surface-light px-2.5 py-1 text-xs text-muted-2">
                        {item.duration}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.topics.map((topic) => (
                        <Badge key={topic} tone="accent">{topic}</Badge>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-1.5">
                      {item.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-2" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
