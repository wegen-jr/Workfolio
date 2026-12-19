
export interface PortfolioSkill {
  id: string;
  name: string;
  proficiency:"BEGINNER"|"INTERMEDIATE"|"ADVANCED";
  category?: string | null;
}

interface SkillsSectionProps {
  skills: PortfolioSkill[];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {

  if (skills.length === 0) return null;

 const groupedSkills = skills.reduce<Record<string, PortfolioSkill[]>>(
  (groups, skill) => {
    const rawCategory = skill.category?.trim() || "Other";

    const category =
      rawCategory.toLowerCase() === "programming language"
        ? "Programming"
        : rawCategory;

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(skill);

    return groups;
  },
  {}
);
  return (
    <section id="skills" className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="border-t border-[var(--portfolio-border)] pt-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
          Expertise
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--portfolio-text)] sm:text-4xl">
          Skills & Strengths
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-[var(--portfolio-muted)]">
          Knowledge and abilities developed through learning, practice, and
          experience.
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--portfolio-muted)]">
                {category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {categorySkills.map((skill) => (
                  <span
                      key={skill.id}
                      className="flex flex-col rounded-lg border border-[var(--portfolio-border)] bg-[var(--portfolio-surface)] px-4 py-2 text-sm font-medium text-[var(--portfolio-text)]"
                    >
                      <span>{skill.name}</span>
                      <span className="mt-1 text-xs text-[var(--portfolio-muted)]">
                        {skill.proficiency.charAt(0) +
                          skill.proficiency.slice(1).toLowerCase()}
                      </span>
                    </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

