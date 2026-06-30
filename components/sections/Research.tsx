import { FileText, UserCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Card, Badge } from "@/components/ui/Card";
import { researchData } from "@/data/research";

export function Research() {
  return (
    <section id="research" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Research"
          title="Research & Independent Studies"
          description="Self-directed and collaborative research into detection methodology and security engineering practice."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {researchData.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <Card className="h-full">
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-color pt-4 text-xs">
                  <span className="flex items-center gap-1.5 text-muted">
                    <UserCheck size={14} className="text-accent" /> {item.role}
                  </span>
                  <a
                    href={item.documentationUrl}
                    target="_blank"
                    className="flex items-center gap-1.5 text-accent hover:underline"
                  >
                    <FileText size={14} /> Documentation
                  </a>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
