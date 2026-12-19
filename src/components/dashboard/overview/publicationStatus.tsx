
import Link from "next/link";
import { ExternalLink, Globe, Lock } from "lucide-react";

interface PublicationStatusProps {
  isPublished: boolean;
  username: string | null;
}

export default function PublicationStatus({
  isPublished,
  username,
}: PublicationStatusProps) {
  const portfolioUrl = username ? `/${username}` : null;

  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-blue-500/10 p-2">
          <Globe size={20} className="text-blue-400" />
        </div>

        <div>
          <h3 className="font-semibold text-white">
            Portfolio visibility
          </h3>
          <p className="text-sm text-zinc-400">
            Your public portfolio availability
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {isPublished ? (
          <>
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-sm font-medium text-emerald-400">
              Published
            </span>
          </>
        ) : (
          <>
            <Lock size={15} className="text-amber-400" />
            <span className="text-sm font-medium text-amber-400">
              Not published
            </span>
          </>
        )}
      </div>

      {isPublished && portfolioUrl && (
        <Link
          href={portfolioUrl}
          target="_blank"
          className="mt-4 inline-flex items-center gap-2 text-sm text-blue-400 transition hover:text-blue-300"
        >
          View portfolio
          <ExternalLink size={15} />
        </Link>
      )}

      {!username && (
        <p className="mt-4 text-sm text-zinc-500">
          Set up your profile username to get your portfolio URL.
        </p>
      )}
    </section>
  );
}
