
import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import type { Education, EducationFormData } from "@/types/education";

interface Props {
  initialData?: Education | null;
  loading: boolean;
  onSubmit: (data: EducationFormData) => Promise<void>;
  onCancel: () => void;
}

const emptyForm: EducationFormData = {
  institution: "",
  qualification: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: "",
  currentlyStudying: false,
  description: "",
  displayOrder: 0,
};

export default function EducationForm({
  initialData,
  loading,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState<EducationFormData>(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialData) {
      setForm(emptyForm);
      return;
    }

    setForm({
      institution: initialData.institution,
      qualification: initialData.qualification,
      fieldOfStudy: initialData.fieldOfStudy ?? "",
      startDate: initialData.startDate?.slice(0, 10) ?? "",
      endDate: initialData.endDate?.slice(0, 10) ?? "",
      currentlyStudying: initialData.currentlyStudying,
      description: initialData.description ?? "",
      displayOrder: initialData.displayOrder,
    });
  }, [initialData]);

  const update = <K extends keyof EducationFormData>(
    key: K,
    value: EducationFormData[K]
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (
      form.startDate &&
      form.endDate &&
      form.endDate < form.startDate &&
      !form.currentlyStudying
    ) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    try {
      await onSubmit({
        ...form,
        endDate: form.currentlyStudying ? "" : form.endDate,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50";

  const labelClass =
    "mb-2 block text-sm font-medium text-zinc-300";

  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-white">
          {initialData ? "Edit education" : "Add education"}
        </h3>

        <p className="mt-1 text-sm text-zinc-400">
          Share your academic background and educational achievements.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Institution
            </label>
            <input
              required
              className={inputClass}
              value={form.institution}
              onChange={(e) => update("institution", e.target.value)}
              placeholder="University or institution"
            />
          </div>

          <div>
            <label className={labelClass}>
              Qualification
            </label>
            <input
              required
              className={inputClass}
              value={form.qualification}
              onChange={(e) => update("qualification", e.target.value)}
              placeholder="e.g. Bachelor's Degree"
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>
              Field of study
            </label>
            <input
              className={inputClass}
              value={form.fieldOfStudy}
              onChange={(e) => update("fieldOfStudy", e.target.value)}
              placeholder="e.g. Computer Science"
            />
          </div>

          <div>
            <label className={labelClass}>
              Start date
            </label>
            <input
              type="date"
              className={inputClass}
              value={form.startDate}
              onChange={(e) => update("startDate", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>
              End date
            </label>
            <input
              type="date"
              disabled={form.currentlyStudying}
              className={inputClass}
              value={form.endDate}
              onChange={(e) => update("endDate", e.target.value)}
            />
          </div>
        </div>

        {/* Currently Studying */}
        <label className="flex items-center gap-3 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={form.currentlyStudying}
            onChange={(e) => {
              update("currentlyStudying", e.target.checked);
              if (e.target.checked) update("endDate", "");
            }}
            className="h-4 w-4 rounded border-zinc-700 accent-blue-600"
          />
          I am currently studying here
        </label>

        {/* Description */}
        <div>
          <label className={labelClass}>
            Description
          </label>
          <textarea
            rows={5}
            className={`${inputClass} resize-y`}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Describe your studies, achievements, or relevant activities..."
          />
        </div>

        {/* Display Order */}
        <div className="max-w-40">
          <label className={labelClass}>
            Display order
          </label>
          <input
            type="number"
            min={0}
            className={inputClass}
            value={form.displayOrder}
            onChange={(e) => update("displayOrder", Number(e.target.value))}
          />
        </div>

        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 border-t border-zinc-800 pt-5">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} />
            {loading
              ? "Saving..."
              : initialData
                ? "Update education"
                : "Save education"}
          </button>
        </div>
      </form>
    </section>
  );
}
