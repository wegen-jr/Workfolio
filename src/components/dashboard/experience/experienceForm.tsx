
import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import type { Experience, ExperienceFormData } from "@/types/experience";

interface Props {
  initialData?: Experience | null;
  loading: boolean;
  onSubmit: (data: ExperienceFormData) => Promise<void>;
  onCancel: () => void;
}

const emptyForm: ExperienceFormData = {
  organization: "",
  position: "",
  employmentType: "",
  location: "",
  description: "",
  startDate: "",
  endDate: "",
  currentlyWorking: false,
  displayOrder: 0,
};

export default function ExperienceForm({
  initialData,
  loading,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState<ExperienceFormData>(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialData) {
      setForm(emptyForm);
      return;
    }

    setForm({
      organization: initialData.organization,
      position: initialData.position,
      employmentType: initialData.employmentType ?? "",
      location: initialData.location ?? "",
      description: initialData.description ?? "",
      startDate: initialData.startDate?.slice(0, 10) ?? "",
      endDate: initialData.endDate?.slice(0, 10) ?? "",
      currentlyWorking: initialData.currentlyWorking,
      displayOrder: initialData.displayOrder,
    });
  }, [initialData]);

  const update = <K extends keyof ExperienceFormData>(
    key: K,
    value: ExperienceFormData[K]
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
      !form.currentlyWorking
    ) {
      setError("End date cannot be earlier than start date.");
      return;
    }

    try {
      await onSubmit({
        ...form,
        endDate: form.currentlyWorking ? "" : form.endDate,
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
          {initialData ? "Edit experience" : "Add experience"}
        </h3>
        <p className="mt-1 text-sm text-zinc-400">
          Share your professional experience and career journey.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Organization
            </label>
            <input
              required
              className={inputClass}
              value={form.organization}
              onChange={(e) => update("organization", e.target.value)}
              placeholder="Company or organization"
            />
          </div>

          <div>
            <label className={labelClass}>
              Position
            </label>
            <input
              required
              className={inputClass}
              value={form.position}
              onChange={(e) => update("position", e.target.value)}
              placeholder="e.g. Frontend Developer"
            />
          </div>

          <div>
            <label className={labelClass}>
              Employment type
            </label>
            <input
              className={inputClass}
              value={form.employmentType}
              onChange={(e) => update("employmentType", e.target.value)}
              placeholder="e.g. Full-time, Internship, Contract"
            />
          </div>

          <div>
            <label className={labelClass}>
              Location
            </label>
            <input
              className={inputClass}
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="e.g. Addis Ababa, Ethiopia"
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
              disabled={form.currentlyWorking}
              className={inputClass}
              value={form.endDate}
              onChange={(e) => update("endDate", e.target.value)}
            />
          </div>
        </div>

        {/* Currently Working */}
        <label className="flex items-center gap-3 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={form.currentlyWorking}
            onChange={(e) => {
              update("currentlyWorking", e.target.checked);
              if (e.target.checked) update("endDate", "");
            }}
            className="h-4 w-4 rounded border-zinc-700 accent-blue-600"
          />
          I currently work here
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
            placeholder="Describe your responsibilities, achievements, and contributions..."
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
                ? "Update experience"
                : "Save experience"}
          </button>
        </div>
      </form>
    </section>
  );
}
