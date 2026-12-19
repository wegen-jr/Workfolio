
"use client";

import { useCallback, useEffect, useState } from "react";
import EducationHeader from "@/components/dashboard/education/educationHeader";
import EducationForm from "@/components/dashboard/education/educationForm";
import EducationCard from "@/components/dashboard/education/educationCard";
import type { Education, EducationFormData } from "@/types/education";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export default function EducationPage() {
  const [items, setItems] = useState<Education[]>([]);
  const [selected, setSelected] = useState<Education | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEducation = useCallback(async () => {
    try {
      setPageLoading(true);
      setError("");

      const response = await fetch("/api/education");
      const result: ApiResponse<Education[]> = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load education.");
      }

      setItems(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load education.");
    } finally {
      setPageLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEducation();
  }, [fetchEducation]);

  const saveEducation = async (data: EducationFormData) => {
    setLoading(true);

    try {
      const response = await fetch(
        selected ? `/api/education/${selected.id}` : "/api/education",
        {
          method: selected ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result: ApiResponse<Education> = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save education.");
      }

      setShowForm(false);
      setSelected(null);
      await fetchEducation();
    } finally {
      setLoading(false);
    }
  };

  const deleteEducation = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this education record?")) {
      return;
    }

    try {
      const response = await fetch(`/api/education/${id}`, {
        method: "DELETE",
      });
      const result: ApiResponse<unknown> = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete education.");
      }

      await fetchEducation();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete education.");
    }
  };

  const openCreate = () => {
    setSelected(null);
    setShowForm(true);
  };

  const openEdit = (education: Education) => {
    setSelected(education);
    setShowForm(true);
  };

  return (
    <div className="space-y-8">
      <EducationHeader onAdd={openCreate} />

      {showForm && (
        <EducationForm
          initialData={selected}
          loading={loading}
          onSubmit={saveEducation}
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
        <p className="text-sm text-muted-foreground">Loading education...</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <h3 className="font-semibold">No education added yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Add your academic background to your portfolio.
          </p>
          <button
            onClick={openCreate}
            className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
          >
            Add education
          </button>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((education) => (
            <EducationCard
              key={education.id}
              education={education}
              onEdit={openEdit}
              onDelete={deleteEducation}
            />
          ))}
        </div>
      )}
    </div>
  );
}
