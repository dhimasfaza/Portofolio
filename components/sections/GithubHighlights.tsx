import { Star, GitFork, ExternalLink, Code2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Card, Badge } from "@/components/ui/Card";
import { repositoriesData } from "@/data/github";

export function GithubHighlights() {
  return (
    <section id="github" className="py-24">
      <Container>
        <SectionTitle
          eyebrow="Open Source"
          title="GitHub Highlights"
          description="Selected repositories — tooling and templates built for security and DevSecOps workflows."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {repositoriesData.map((repo, i) => (
            <Reveal key={repo.id} delay={(i % 3) * 70}>
              <Card className="h-full">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Code2 size={15} className="text-accent" />
                    {repo.name}
                  </h3>
                  <a href={repo.url} target="_blank" aria-label={`Open ${repo.name} on GitHub`}>
                    <ExternalLink size={14} className="text-muted-2 hover:text-accent" />
                  </a>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{repo.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {repo.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-border-color pt-4 font-mono-tech text-xs text-muted-2">
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" /> {repo.language}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star size={13} /> {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={13} /> {repo.forks}
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
