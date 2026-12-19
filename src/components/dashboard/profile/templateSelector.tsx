
"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Monitor, Code2 } from "lucide-react";

type PortfolioTemplate = "GENERAL" | "DEVELOPER";

interface TemplateOption {
  value: PortfolioTemplate;
  name: string;
  description: string;
  icon: typeof Monitor;
  features: string[];
}

const templates: TemplateOption[] = [
  {
    value: "GENERAL",
    name: "General Professional",
    description:
      "A clean, versatile portfolio for professionals across different fields.",
    icon: Monitor,
    features: [
      "Professional introduction",
      "Projects and experience",
      "Education and skills",
    ],
  },
  {
    value: "DEVELOPER",
    name: "Developer",
    description:
      "A modern, developer-focused portfolio with a technical visual identity.",
    icon: Code2,
    features: [
      "Developer-focused introduction",
      "Animated technology marquee",
      "Featured projects and tech stack",
    ],
  },
];

export default function TemplateSelector() {
  const [selected, setSelected] =
    useState<PortfolioTemplate | null>(null);

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch("/api/profile");

        if (!response.ok) {
          throw new Error("Unable to load your profile.");
        }

        const result = await response.json();

        setSelected(result.profile.template ?? "GENERAL");
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  async function handleTemplateChange(
    template: PortfolioTemplate
  ) {
    if (template === selected || saving) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ template }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Failed to update portfolio template."
        );
      }

      setSelected(result.profile.template);
      setSuccess("Portfolio template updated successfully.");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8">
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Appearance
        </p>

        <h3 className="mt-2 text-xl font-bold text-white">
          Portfolio Template
        </h3>

        <p className="mt-2 text-sm leading-6 text-zinc-400">
          Choose how your public portfolio looks. Your projects,
          skills, education, and experience will remain unchanged.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center gap-3 py-8 text-sm text-zinc-400">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading your template...
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {templates.map((template) => {
            const Icon = template.icon;
            const isSelected = selected === template.value;

            return (
              <button
                key={template.value}
                type="button"
                disabled={saving}
                onClick={() => handleTemplateChange(template.value)}
                className={`relative rounded-xl border p-5 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-white/10 bg-zinc-950/50 hover:border-white/30"
                } disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                      isSelected
                        ? "bg-indigo-500/20 text-indigo-400"
                        : "bg-white/5 text-zinc-400"
                    }`}
                  >
                    <Icon size={22} />
                  </div>

                  {isSelected && (
                    <span className="flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-400">
                      <Check size={13} />
                      Selected
                    </span>
                  )}
                </div>

                <h4 className="mt-5 font-semibold text-white">
                  {template.name}
                </h4>

                <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-400">
                  {template.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {template.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs text-zinc-400"
                    >
                      <Check
                        size={13}
                        className="shrink-0 text-indigo-400"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <span
                    className={`text-xs font-semibold ${
                      isSelected
                        ? "text-indigo-400"
                        : "text-zinc-300"
                    }`}
                  >
                    {isSelected ? "Currently active" : "Select template"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {saving && (
        <p className="mt-5 flex items-center gap-2 text-sm text-zinc-400">
          <Loader2 size={15} className="animate-spin" />
          Saving your selection...
        </p>
      )}

      {error && (
        <p className="mt-5 text-sm text-red-400">{error}</p>
      )}

      {success && (
        <p className="mt-5 text-sm text-emerald-400">{success}</p>
      )}
    </section>
  );
}
