import { Award, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { certificationsData } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Certifications"
          title="Certifications"
          description="Industry-recognized credentials across security operations, offensive security, and cloud."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((cert, i) => (
            <Reveal key={cert.id} delay={(i % 3) * 70}>
              <Card className="h-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent">
                  <Award size={18} />
                </div>
                <h3 className="mt-4 text-sm font-semibold leading-snug text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-muted">{cert.issuer}</p>

                <dl className="mt-4 space-y-1.5 font-mono-tech text-xs text-muted-2">
                  <div className="flex justify-between gap-2">
                    <dt>Issued</dt>
                    <dd className="text-muted">{cert.issueDate}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Credential ID</dt>
                    <dd className="truncate text-muted">{cert.credentialId}</dd>
                  </div>
                </dl>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent hover:underline"
                >
                  Verify credential <ExternalLink size={12} />
                </a>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
