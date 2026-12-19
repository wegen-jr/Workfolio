
"use client";

import { useCallback, useEffect, useState } from "react";
import ExperienceHeader from "@/components/dashboard/experience/experienceHeader";
import ExperienceForm from "@/components/dashboard/experience/experienceForm";
import ExperienceCard from "@/components/dashboard/experience/experienceCard";
import type { Experience, ExperienceFormData } from "@/types/experience";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export default function ExperiencePage() {
  const [items, setItems] = useState<Experience[]>([]);
  const [selected, setSelected] = useState<Experience | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchExperience = useCallback(async () => {
    try {
      setPageLoading(true);
      setError("");

      const response = await fetch("/api/experience");
      const result: ApiResponse<Experience[]> = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load experience.");
      }

      setItems(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load experience.");
    } finally {
      setPageLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchExperience();
  }, [fetchExperience]);

  const saveExperience = async (data: ExperienceFormData) => {
    setLoading(true);

    try {
      const response = await fetch(
        selected ? `/api/experience/${selected.id}` : "/api/experience",
        {
          method: selected ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result: ApiResponse<Experience> = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save experience.");
      }

      setShowForm(false);
      setSelected(null);
      await fetchExperience();
    } finally {
      setLoading(false);
    }
  };

  const deleteExperience = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this experience record?")) {
      return;
    }

    try {
      const response = await fetch(`/api/experience/${id}`, {
        method: "DELETE",
      });
      const result: ApiResponse<unknown> = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete experience.");
      }

      await fetchExperience();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete experience.");
    }
  };

  const openCreate = () => {
    setSelected(null);
    setShowForm(true);
  };

  const openEdit = (experience: Experience) => {
    setSelected(experience);
    setShowForm(true);
  };

  return (
    <div className="space-y-8">
      <ExperienceHeader onAdd={openCreate} />

      {showForm && (
        <ExperienceForm
          initialData={selected}
          loading={loading}
          onSubmit={saveExperience}
          onCancel={() => {
            setShowForm(false);
            setSelected(null);
          }}
        />
      )}

      {error && (
        <p className="rounded-lg border border-destructive/30 p-3 text-sm text-destructive">
          {error}
        </p>
      )}

      {pageLoading ? (
        <p className="text-sm text-muted-foreground">Loading experience...</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <h3 className="font-semibold">No experience added yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Add your professional experience to your portfolio.
          </p>
          <button
            onClick={openCreate}
            className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
          >
            Add experience
          </button>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              onEdit={openEdit}
              onDelete={deleteExperience}
            />
          ))}
        </div>
      )}
    </div>
  );
}
