
"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import TechnologySelector, {
  type TechnologyOption,
} from "./technologySelector";

export interface ProjectFormData {
  title: string;
  description: string;
  imageUrl: string | null;
  imageFile: File | null;
  liveUrl: string | null;
  githubUrl: string | null;
  technologyIds: string[];
  featured: boolean;
  status: "DRAFT" | "PUBLISHED" | "UNPUBLISHED";
}

interface ProjectFormProps {
  initialData?: ProjectFormData;
  technologies: TechnologyOption[];
  onSubmit: (data: ProjectFormData) => Promise<void>;
  onCancel: () => void;
}

const emptyProject: ProjectFormData = {
  title: "",
  description: "",
  imageUrl: null,
  imageFile: null,
  liveUrl: null,
  githubUrl: null,
  technologyIds: [],
  featured: false,
  status: "DRAFT",
};

export default function ProjectForm({
  initialData,
  technologies,
  onSubmit,
  onCancel,
}: ProjectFormProps) {
  const [formData, setFormData] = useState<ProjectFormData>(
    initialData ?? emptyProject
  );

  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.imageUrl ?? null
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  function handleChange(
    field: "title" | "description" | "liveUrl" | "githubUrl",
    value: string
  ) {
    setFormData((prev) => ({
      ...prev,
      [field]:
        value.trim() === "" &&
        field !== "title" &&
        field !== "description"
          ? null
          : value,
    }));
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setSubmitError("Only JPEG, PNG, and WebP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setSubmitError("Image must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setSubmitError(null);

    setFormData((prev) => ({
      ...prev,
      imageFile: file,
    }));

    setImagePreview(URL.createObjectURL(file));
  }

  function handleRemoveImage() {
    setFormData((prev) => ({
      ...prev,
      imageFile: null,
      imageUrl: null,
    }));

    setImagePreview(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formData.title.trim()) {
      setSubmitError("Project title is required.");
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError(null);

      await onSubmit(formData);
    } catch (error) {
      console.error("Project form submission error:", error);

      setSubmitError(
        error instanceof Error
          ? error.message
          : "Failed to save project. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Title */}
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-300">
          Project Title *
        </label>

        <input
          required
          value={formData.title}
          disabled={isSubmitting}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="e.g. Student Management System"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
        />
      </div>

      {/* Description */}
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-300">
          Description
        </label>

        <textarea
          rows={4}
          value={formData.description}
          disabled={isSubmitting}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Describe what your project does and the problem it solves..."
          className="w-full resize-y rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
        />
      </div>

      {/* Project Image */}
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-300">
          Project Image
        </label>

        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          disabled={isSubmitting}
          onChange={handleImageChange}
          className="block w-full text-sm text-zinc-400 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-blue-500 disabled:opacity-50"
        />

        {imagePreview && (
          <div className="relative mt-4">
            <img
              src={imagePreview}
              alt="Project preview"
              className="h-48 w-full rounded-lg border border-zinc-800 object-cover"
            />

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleRemoveImage}
              className="absolute right-2 top-2 rounded-lg bg-black/70 px-3 py-1.5 text-xs text-white hover:bg-red-600 disabled:opacity-50"
            >
              Remove image
            </button>
          </div>
        )}

        <p className="mt-2 text-xs text-zinc-500">
          Upload a project screenshot or preview image. PNG, JPG or WebP.
          Maximum size: 5 MB.
        </p>
      </div>

      {/* Project Links */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            Live Demo URL
          </label>

          <input
            type="url"
            value={formData.liveUrl ?? ""}
            disabled={isSubmitting}
            onChange={(e) => handleChange("liveUrl", e.target.value)}
            placeholder="https://myproject.com"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            GitHub Repository URL
          </label>

          <input
            type="url"
            value={formData.githubUrl ?? ""}
            disabled={isSubmitting}
            onChange={(e) => handleChange("githubUrl", e.target.value)}
            placeholder="https://github.com/username/project"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
          />
        </div>
      </div>

      {/* Technology Catalog */}
      <TechnologySelector
        technologies={technologies}
        selectedIds={formData.technologyIds}
        onChange={(technologyIds) =>
          setFormData((prev) => ({
            ...prev,
            technologyIds,
          }))
        }
      />

      {/* Featured and Status */}
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={formData.featured}
            disabled={isSubmitting}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                featured: e.target.checked,
              }))
            }
            className="accent-blue-500"
          />
          Feature this project
        </label>

        <div className="flex items-center gap-3">
          <label htmlFor="project-status" className="text-sm text-zinc-300">
            Status
          </label>

          <select
            id="project-status"
            value={formData.status}
            disabled={isSubmitting}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                status: e.target.value as ProjectFormData["status"],
              }))
            }
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="UNPUBLISHED">Unpublished</option>
          </select>
        </div>
      </div>

      {/* Submission Error */}
      {submitError && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {submitError}
        </p>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3 border-t border-zinc-800 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-lg border border-zinc-700 px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : initialData
              ? "Save Changes"
              : "Create Project"}
        </button>
      </div>
    </form>
  );
}
