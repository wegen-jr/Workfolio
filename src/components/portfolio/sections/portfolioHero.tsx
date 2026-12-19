
interface PortfolioHeroProps {
  name: string;
  headline: string | null;
  bio?: string | null;
  location?: string | null;
  avatarUrl?: string | null;
}

export default function PortfolioHero({
  name,
  headline,
  bio,
  location,
  avatarUrl,
}: PortfolioHeroProps) {
  return (
    <section
      id="home"
      className="grid items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.3fr_0.7fr] lg:px-16 lg:py-28"
    >
      <div className="max-w-3xl">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
          Personal Portfolio
        </p>

        <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-[var(--portfolio-text)] sm:text-6xl lg:text-7xl">
          Hi, I&apos;m {name}.
        </h1>

        {headline &&<h2 className="mt-6 max-w-2xl text-2xl font-medium leading-snug text-[var(--portfolio-muted)] sm:text-3xl">
          {headline}
        </h2>}
        {bio && (
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--portfolio-muted)]">
            {bio}
          </p>
        )}

        {location && (
          <p className="mt-5 text-sm text-[var(--portfolio-muted)]">
            {location}
          </p>
        )}

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-[var(--portfolio-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Explore My Work
          </a>

          <a
            href="#contact"
            className="rounded-full border border-[var(--portfolio-border)] px-7 py-3.5 text-sm font-semibold text-[var(--portfolio-text)] transition-colors hover:bg-[var(--portfolio-surface-secondary)]"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {avatarUrl && (
        <div className="mx-auto w-full max-w-sm">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--portfolio-border)] bg-[var(--portfolio-surface-secondary)]">
            <img
              src={avatarUrl}
              alt={`${name}'s portrait`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
