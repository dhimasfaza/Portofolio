import { Trophy, Mic, FlaskConical, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Card, Badge } from "@/components/ui/Card";
import { achievementsData } from "@/data/achievements";
import { Achievement } from "@/types";

const typeIcon: Record<Achievement["type"], React.ComponentType<{ size?: number; className?: string }>> = {
  Award: Trophy,
  Conference: Mic,
  Lab: FlaskConical,
  Organization: Users,
};

const typeTone: Record<Achievement["type"], "success" | "accent" | "warning" | "default"> = {
  Award: "warning",
  Conference: "accent",
  Lab: "success",
  Organization: "default",
};

export function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Achievements"
          title="Achievements & Activities"
          description="Awards, talks, lab work, and community involvement."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {achievementsData.map((item, i) => {
            const Icon = typeIcon[item.type];
            return (
              <Reveal key={item.id} delay={(i % 2) * 80}>
                <Card className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={typeTone[item.type]}>{item.type}</Badge>
                        <span className="font-mono-tech text-xs text-muted-2">{item.date}</span>
                      </div>
                      <h3 className="mt-2 text-sm font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                      {item.organizer && (
                        <p className="mt-2 text-xs text-muted-2">{item.organizer}</p>
                      )}
                    </div>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
