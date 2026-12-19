
interface SocialLinksProps {
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  websiteUrl?: string | null;
}

export default function SocialLinks({
  githubUrl,
  linkedinUrl,
  websiteUrl,
}: SocialLinksProps) {
  const links = [
    { label: "GitHub", url: githubUrl },
    { label: "LinkedIn", url: linkedinUrl },
    { label: "Personal Website", url: websiteUrl },
  ].filter(
    (link): link is { label: string; url: string } => Boolean(link.url)
  );

  if (links.length === 0) return null;

  return (
    <nav aria-label="Social links" className="flex flex-wrap gap-5">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[var(--portfolio-muted)] transition-colors hover:text-[var(--portfolio-accent)]"
        >
          {link.label} ↗
        </a>
      ))}
    </nav>
  );
}
