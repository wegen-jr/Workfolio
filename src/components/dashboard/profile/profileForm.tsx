
import { Save } from "lucide-react";

export interface ProfileFormData {
  fullName: string;
  username: string;
  contactEmail: string;
  headline: string;
  bio: string;
  location: string;
  template: "GENERAL" | "DEVELOPER";
}

interface ProfileFormProps {
  initialData: ProfileFormData;
  onSubmit: (data: ProfileFormData) => Promise<void>;
  submitLabel?: string;
}

export default function ProfileForm({
  initialData,
  onSubmit,
  submitLabel = "Save changes",
}: ProfileFormProps) {
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    await onSubmit({
      fullName: String(formData.get("fullName") ?? ""),
      username: String(formData.get("username") ?? ""),
      contactEmail: String(formData.get("contactEmail") ?? ""),
      headline: String(formData.get("headline") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      location: String(formData.get("location") ?? ""),
      template: String(
        formData.get("template") ?? "DEVELOPER"
      ) as "GENERAL" | "DEVELOPER",
    });
  }

  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-white">
          Personal information
        </h3>
        <p className="mt-1 text-sm text-zinc-400">
          Introduce yourself and tell people what you do.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              defaultValue={initialData.fullName}
              required
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              defaultValue={initialData.username}
              required
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
            />
            <p className="mt-2 text-xs text-zinc-500">
              Your public portfolio address.
            </p>
          </div>
        </div>

        {/* Portfolio Template */}
        <div>
          <label
            htmlFor="template"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Portfolio template
          </label>

          <select
            id="template"
            name="template"
            defaultValue={initialData.template ?? "DEVELOPER"}
            required
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500"
          >
            <option value="DEVELOPER">Developer</option>
            <option value="GENERAL">General</option>
          </select>

          <p className="mt-2 text-xs text-zinc-500">
            Choose the layout that best represents your professional portfolio.
          </p>
        </div>

        {/* Contact Email */}
        <div>
          <label
            htmlFor="contactEmail"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Contact email
          </label>

          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            defaultValue={initialData.contactEmail}
            placeholder="e.g. you@example.com"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
          />

          <p className="mt-2 text-xs text-zinc-500">
            Email address visitors can use to contact you.
          </p>
        </div>

        {/* Professional Headline */}
        <div>
          <label
            htmlFor="headline"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Professional headline
          </label>
          <input
            id="headline"
            name="headline"
            defaultValue={initialData.headline}
            placeholder="e.g. Full Stack Developer"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
          />
        </div>

        {/* About Me */}
        <div>
          <label
            htmlFor="bio"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            About me
          </label>
          <textarea
            id="bio"
            name="bio"
            defaultValue={initialData.bio}
            rows={5}
            placeholder="Write a short introduction about yourself..."
            className="w-full resize-y rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
          />
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="location"
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            Location
          </label>
          <input
            id="location"
            name="location"
            defaultValue={initialData.location}
            placeholder="e.g. Dire Dawa, Ethiopia"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end border-t border-zinc-800 pt-5">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            <Save size={16} />
            {submitLabel}
          </button>
        </div>
      </form>
    </section>
  );
}
