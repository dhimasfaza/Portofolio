import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { SkillCard } from "@/components/SkillCard";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Skills"
          title="Technical Skills"
          description="A working toolkit across security operations, offensive testing, and the cloud-native infrastructure that needs defending."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 80}>
              <SkillCard category={category} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
