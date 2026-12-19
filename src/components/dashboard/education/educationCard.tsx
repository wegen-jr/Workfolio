
import {
  CalendarDays,
  Pencil,
  Trash2,
  GraduationCap,
} from "lucide-react";
import type { Education } from "@/types/education";

interface Props {
  education: Education;
  onEdit: (education: Education) => void;
  onDelete: (id: string) => void;
}

const formatDate = (date: string | null) =>
  date
    ? new Date(date).toLocaleDateString(undefined, {
        month: "short",
        year: "numeric",
      })
    : "Not specified";

export default function EducationCard({
  education,
  onEdit,
  onDelete,
}: Props) {
  return (
    <article className="group rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-zinc-700">
      {/* Education Information */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="rounded-lg bg-zinc-800 p-3 text-zinc-300">
            <GraduationCap size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              {education.qualification}
            </h3>

            <p className="text-sm text-zinc-400">
              {education.institution}
            </p>

            {education.fieldOfStudy && (
              <p className="mt-1 text-sm text-zinc-500">
                {education.fieldOfStudy}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onEdit(education)}
            aria-label="Edit education"
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <Pencil size={15} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(education.id)}
            aria-label="Delete education"
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Study Period */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-800 pt-4 text-xs text-zinc-400">
        <CalendarDays size={14} />
        {formatDate(education.startDate)} –{" "}
        {education.currentlyStudying
          ? "Present"
          : formatDate(education.endDate)}
      </div>

      {/* Current Status */}
      {education.currentlyStudying && (
        <div className="mt-3">
          <span className="inline-block rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
            Currently studying
          </span>
        </div>
      )}

      {/* Description */}
      {education.description && (
        <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-zinc-400">
          {education.description}
        </p>
      )}
    </article>
  );
}
