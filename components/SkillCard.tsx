import * as Icons from "lucide-react";
import { SkillCategory } from "@/types";
import { Card } from "@/components/ui/Card";

export function SkillCard({ category }: { category: SkillCategory }) {
  const Icon =
    (Icons as unknown as Record<string, Icons.LucideIcon>)[category.icon] ??
    Icons.Code2;

  return (
    <Card className="group h-full overflow-hidden border border-border/50 bg-card/60 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary transition-transform duration-300 group-hover:scale-110">
          <Icon size={22} />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {category.title}
          </h3>

          <p className="text-sm text-muted">
            {category.skills.length} Technologies
          </p>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill.name}
            className="
              rounded-full
              border
              border-border/60
              bg-surface-light
              px-3
              py-1.5
              text-sm
              font-medium
              text-muted
              transition-all
              duration-300
              hover:border-primary/40
              hover:bg-primary/10
              hover:text-primary
            "
          >
            {skill.name}
          </span>
        ))}
      </div>
    </Card>
  );
}