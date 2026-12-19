
interface AboutSectionProps {
  bio: string | null;
}

export default function AboutSection({ bio }: AboutSectionProps) {

  return (
    <section id="about" className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="grid gap-8 border-t border-[var(--portfolio-border)] pt-12 md:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
            About
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--portfolio-text)] sm:text-4xl">
            A little about me.
          </h2>
        </div>

        <div className="max-w-3xl">
          {bio&&<p className="whitespace-pre-line text-lg leading-9 text-[var(--portfolio-muted)]">
            {bio}
          </p>
          }
        </div>
      </div>
    </section>
  );
}
