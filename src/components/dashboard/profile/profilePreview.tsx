
import {
  Code2,
  BriefcaseBusiness,
  Globe,
  MapPin,
  UserRound,
  ExternalLink,
} from "lucide-react";

interface ProfilePreviewProps {
  fullName: string;
  username: string;
  headline: string;
  bio: string;
  location: string;
  avatarUrl?: string | null;
  githubUrl: string;
  linkedinUrl: string;
  websiteUrl: string;
}

export default function ProfilePreview({
  fullName,
  username,
  headline,
  bio,
  location,
  avatarUrl,
  githubUrl,
  linkedinUrl,
  websiteUrl,
}: ProfilePreviewProps) {
 const socialLinks = [
  { url: githubUrl, icon: Code2, label: "GitHub" },
  { url: linkedinUrl, icon: BriefcaseBusiness, label: "LinkedIn" },
  { url: websiteUrl, icon: Globe, label: "Website" },
].filter((link) => link.url);

  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-white">
          Profile preview
        </h3>
        <p className="mt-1 text-sm text-zinc-400">
          A preview of your public identity.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-[#09090B] p-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-800">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound size={34} className="text-zinc-400" />
            )}
          </div>

          <h4 className="mt-4 text-xl font-bold text-white">
            {fullName || "Your name"}
          </h4>

          <p className="mt-1 text-sm text-blue-400">
            {headline || "Your professional headline"}
          </p>

          {location && (
            <p className="mt-3 flex items-center gap-1 text-xs text-zinc-500">
              <MapPin size={14} />
              {location}
            </p>
          )}
        </div>

        <div className="my-6 border-t border-zinc-800" />

        <p className="whitespace-pre-wrap text-center text-sm leading-7 text-zinc-400">
          {bio || "Your introduction will appear here."}
        </p>

        {socialLinks.length > 0 && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="rounded-lg border border-zinc-800 p-2.5 text-zinc-400 transition hover:border-blue-500/50 hover:text-blue-400"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        )}

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-500">
          <span>workfolio.pro.et/{username || "username"}</span>
          <ExternalLink size={13} />
        </div>
      </div>
    </section>
  );
}
