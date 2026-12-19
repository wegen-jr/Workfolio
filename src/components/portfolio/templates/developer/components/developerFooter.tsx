
import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { DeveloperProfile } from "../developerTypes";

interface Props {
  profile: DeveloperProfile;
}

export default function DeveloperFooter({ profile }: Props) {
  const socialLinks = [
    { label: "GitHub", url: profile.githubUrl },
    { label: "LinkedIn", url: profile.linkedinUrl },
    { label: "Website", url: profile.websiteUrl },
  ].filter((link) => link.url);

  return (
    <footer
      className="border-t py-9"
      style={{ borderColor: "var(--dev-border)" }}
    >
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        {/* Identity */}
        <div>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm font-bold tracking-tight transition-colors hover:text-[var(--dev-accent)]"
          >
            {profile.name}
            <span style={{ color: "var(--dev-accent)" }}>.</span>
          </a>

          <p
            className="mt-2 text-[11px]"
            style={{ color: "var(--dev-muted)" }}
          >
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-xs transition-colors hover:text-[var(--dev-accent)]"
              style={{ color: "var(--dev-muted)" }}
            >
              {link.label}
              <ArrowUpRight
                size={12}
                className="opacity-50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:border-[var(--dev-accent)] hover:text-[var(--dev-accent)]"
            style={{ borderColor: "var(--dev-border)" }}
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>

      <div
        className="mt-8 flex flex-col gap-2 border-t pt-5 sm:flex-row sm:items-center sm:justify-between"
        style={{ borderColor: "var(--dev-border)" }}
      >
        <span
          className="font-mono text-[9px] uppercase tracking-[0.16em]"
          style={{ color: "var(--dev-muted)" }}
        >
          Designed with intention. Built with code.
        </span>

        <a
          href="#home"
          className="text-[10px] transition-colors hover:text-[var(--dev-accent)]"
          style={{ color: "var(--dev-muted)" }}
        >
          Back to the beginning ↑
        </a>
      </div>
    </footer>
  );
}
