import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Target, Compass } from "lucide-react";
import { aboutData } from "@/data/about";

export function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionTitle eyebrow="About" title="A bit about how I work" />

        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <p className="text-lg font-medium leading-relaxed text-foreground">
              {aboutData.introduction}
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {aboutData.biography.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <Card className="h-fit">
              <div className="flex items-start gap-3">
                <Target className="mt-0.5 shrink-0 text-accent" size={20} />
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Career Objective</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{aboutData.objective}</p>
                </div>
              </div>
            </Card>

            <Card className="mt-6">
              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 shrink-0 text-accent" size={20} />
                <div className="w-full">
                  <h3 className="text-sm font-semibold text-foreground">Areas of Interest</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {aboutData.interests.map((interest) => (
                      <li
                        key={interest}
                        className="font-mono-tech rounded border border-border-color bg-surface-light px-2.5 py-1 text-xs text-muted"
                      >
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
