import { Mail, Code2, Briefcase, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/ContactForm";
import { contactData } from "@/data/contact";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Contact"
          title="Let's Talk Security"
          description="Open to full-time roles, contract security engagements, and conversations about hardening interesting systems."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Card className="h-full">
              <ContactItem icon={Mail} label="Email" value={contactData.email} href={`mailto:${contactData.email}`} />
              <ContactItem icon={Code2} label="GitHub" value={contactData.github.replace("https://", "")} href={contactData.github} />
              <ContactItem icon={Briefcase} label="LinkedIn" value={contactData.linkedin.replace("https://", "")} href={contactData.linkedin} />
              <ContactItem icon={MapPin} label="Location" value={contactData.location} />
            </Card>
          </Reveal>

          <Reveal delay={100}>
            <Card>
              <ContactForm />
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-3 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent">
        <Icon size={16} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-2">{label}</p>
        <p className="truncate text-sm text-foreground">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} className="block border-b border-border-color last:border-0 hover:text-accent">
      {content}
    </a>
  ) : (
    <div className="border-b border-border-color last:border-0">{content}</div>
  );
}
