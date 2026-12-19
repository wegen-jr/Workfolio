
import { UserRound, Pencil } from "lucide-react";
import AvatarUpload from "./avatarUpload";

interface ProfileHeaderProps {
  fullName: string;
  headline: string;
  username: string;
  avatarUrl?: string | null;
  onEdit: () => void;
  onAvatarUpload: (url: string) => void;
}

export default function ProfileHeader({
  fullName,
  headline,
  username,
  avatarUrl,
  onEdit,
  onAvatarUpload,
}: ProfileHeaderProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-800">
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

        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-white">{fullName}</h2>

          <p className="mt-1 text-sm text-zinc-400">
            {headline || "Add a professional headline"}
          </p>

          <p className="mt-2 text-xs text-blue-400">/{username}</p>

          <div className="mt-3">
            <AvatarUpload
              currentAvatarUrl={avatarUrl}
              onUploadSuccess={onAvatarUpload}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-3 py-2 text-sm text-zinc-300 transition hover:border-blue-500/50 hover:bg-zinc-800"
        >
          <Pencil size={15} />
          Edit profile
        </button>
      </div>
    </section>
  );
}
