
import type { DeveloperTechnology } from "../developerTypes";

interface Props {
  technologies: DeveloperTechnology[];
}

export default function TechnologyMarquee({ technologies }: Props) {
  if (technologies.length === 0) return null;

  const items = [...technologies, ...technologies];

  return (
    <section
      aria-label="Technologies used"
      className="relative overflow-hidden border-y py-7"
      style={{ borderColor: "var(--dev-border)" }}
    >
      <div className="mb-5 text-center font-mono text-[9px] uppercase tracking-[0.25em]"
        style={{ color: "var(--dev-muted)" }}
      >
        Technologies I work with
      </div>

      <div className="tech-marquee flex w-max items-center gap-12">
        {items.map((technology, index) => (
          <span
            key={`${technology.id}-${index}`}
            className="whitespace-nowrap text-lg font-semibold tracking-tight sm:text-xl"
            style={{
              color: index % 2 === 0 ? "var(--dev-text)" : "var(--dev-muted)",
            }}
          >
            {technology.name}
            <span
              className="ml-12 text-sm"
              style={{ color: "var(--dev-accent)" }}
            >
              ✳
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
