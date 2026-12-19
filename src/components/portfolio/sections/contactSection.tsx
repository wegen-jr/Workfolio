
interface ContactSectionProps {
  email?: string | null;
  location?: string | null;
}

export default function ContactSection({
  email,
  location,
}: ContactSectionProps) {
  if (!email && !location) return null;

  return (
    <section id="contact" className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="rounded-3xl bg-[var(--portfolio-surface-secondary)] px-8 py-12 sm:px-12 sm:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
          Get in Touch
        </p>

        <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-[var(--portfolio-text)] sm:text-5xl">
          Let&apos;s connect and create something meaningful.
        </h2>

        <p className="mt-5 max-w-xl leading-7 text-[var(--portfolio-muted)]">
          Have a question, an opportunity, or an idea worth discussing?
          Feel free to reach out.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          {email && (
            <a
              href={`mailto:${email}`}
              className="rounded-full bg-[var(--portfolio-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Send an Email
            </a>
          )}

          {location && (
            <p className="text-sm text-[var(--portfolio-muted)]">
              {location}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
