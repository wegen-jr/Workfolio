
import {
  CalendarDays,
  Pencil,
  Trash2,
  BriefcaseBusiness,
} from "lucide-react";
import type { Experience } from "@/types/experience";

interface Props {
  experience: Experience;
  onEdit: (experience: Experience) => void;
  onDelete: (id: string) => void;
}

const formatDate = (date: string | null) =>
  date
    ? new Date(date).toLocaleDateString(undefined, {
        month: "short",
        year: "numeric",
      })
    : "Not specified";

export default function ExperienceCard({
  experience,
  onEdit,
  onDelete,
}: Props) {
  return (
    <article className="group rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-zinc-700">
      {/* Experience Information */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="rounded-lg bg-zinc-800 p-3 text-zinc-300">
            <BriefcaseBusiness size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              {experience.position}
            </h3>
            <p className="text-sm text-zinc-400">
              {experience.organization}
            </p>

            {experience.location && (
              <p className="mt-1 text-xs text-zinc-500">
                {experience.location}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit(experience)}
            aria-label="Edit experience"
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <Pencil size={15} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(experience.id)}
            aria-label="Delete experience"
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Employment Period */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-4 text-xs text-zinc-400">
        <CalendarDays size={14} />
        {formatDate(experience.startDate)} –{" "}
        {experience.currentlyWorking
          ? "Present"
          : formatDate(experience.endDate)}
      </div>

      {/* Employment Type */}
      <div className="mt-3 flex flex-wrap gap-2">
        {experience.employmentType && (
          <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300">
            {experience.employmentType}
          </span>
        )}

        {experience.currentlyWorking && (
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
            Currently working
          </span>
        )}
      </div>

      {/* Description */}
      {experience.description && (
        <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-zinc-400">
          {experience.description}
        </p>
      )}
    </article>
  );
}
