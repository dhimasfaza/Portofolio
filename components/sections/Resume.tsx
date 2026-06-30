import { Download, FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { heroData } from "@/data/site";

export function Resume() {
  return (
    <section id="resume" className="py-24">
      <Container>
        <SectionTitle eyebrow="Resume" title="Resume" align="center" className="mx-auto" />

        <Reveal>
          <div className="mx-auto flex max-w-lg flex-col items-center rounded-xl border border-border-color bg-surface p-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
              <FileText size={28} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">
              {heroData.name} — Resume
            </h3>
            <p className="mt-2 text-sm text-muted">
              Full professional history, certifications, and technical skills in a single PDF.
            </p>
            <Button href={heroData.resumeUrl} icon={Download} className="mt-6" target="_blank">
              Download Resume (PDF)
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
