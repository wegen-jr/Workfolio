
import {
  Code2,
  BriefcaseBusiness,
  Globe,
  Save,
} from "lucide-react";
export interface SocialLinksData {
  githubUrl: string;
  linkedinUrl: string;
  websiteUrl: string;
}

interface SocialLinksFormProps {
  initialData: SocialLinksData;
  onSubmit: (data: SocialLinksData) => void;
}

export default function SocialLinksForm({
  initialData,
  onSubmit,
}: SocialLinksFormProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    onSubmit({
      githubUrl: String(formData.get("githubUrl") ?? ""),
      linkedinUrl: String(formData.get("linkedinUrl") ?? ""),
      websiteUrl: String(formData.get("websiteUrl") ?? ""),
    });
  }

 const fields = [
  {
    name: "githubUrl",
    label: "GitHub",
    placeholder: "https://github.com/username",
    icon: Code2,
    value: initialData.githubUrl,
  },
  {
    name: "linkedinUrl",
    label: "LinkedIn",
    placeholder: "https://linkedin.com/in/username",
    icon: BriefcaseBusiness,
    value: initialData.linkedinUrl,
  },
  {
    name: "websiteUrl",
    label: "Personal website",
    placeholder: "https://yourwebsite.com",
    icon: Globe,
    value: initialData.websiteUrl,
  },
];

  return (
    <section className="rounded-xl border border-zinc-800 bg-[#111113] p-6">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-white">
          Social links
        </h3>
        <p className="mt-1 text-sm text-zinc-400">
          Connect your professional profiles and website.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="mb-2 block text-sm font-medium text-zinc-300"
              >
                {field.label}
              </label>

              <div className="flex items-center rounded-lg border border-zinc-700 bg-zinc-900 transition focus-within:border-blue-500">
                <div className="px-3 text-zinc-500">
                  <Icon size={18} />
                </div>

                <input
                  id={field.name}
                  name={field.name}
                  type="url"
                  defaultValue={field.value}
                  placeholder={field.placeholder}
                  className="w-full bg-transparent py-3 pr-4 text-sm text-white outline-none placeholder:text-zinc-600"
                />
              </div>
            </div>
          );
        })}

        <div className="flex justify-end border-t border-zinc-800 pt-5">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
          >
            <Save size={16} />
            Save links
          </button>
        </div>
      </form>
    </section>
  );
}
