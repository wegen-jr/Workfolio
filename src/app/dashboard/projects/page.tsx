"use client";

import { useEffect, useState } from "react";
import ProjectsHeader from "@/components/dashboard/projects/projectsHeader";
import ProjectCard from "@/components/dashboard/projects/projectCard";
import ProjectForm, {
  type ProjectFormData,
} from "@/components/dashboard/projects/projectForm";
import type { TechnologyOption } from "@/components/dashboard/projects/technologySelector";

interface Project extends ProjectFormData {
  id: string;
}

interface ApiProject {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  status: "DRAFT" | "PUBLISHED" | "UNPUBLISHED";
  technologies: {
    technology: TechnologyOption;
  }[];
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [technologies, setTechnologies] = useState<TechnologyOption[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Load projects and technologies
  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        setError(null);

        const [projectsResponse, technologiesResponse] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/technologies"),
        ]);

        if (!projectsResponse.ok || !technologiesResponse.ok) {
          throw new Error("Failed to load projects or technologies.");
        }

        const projectsResult = await projectsResponse.json();
        const technologiesResult = await technologiesResponse.json();

        const mappedProjects: Project[] = projectsResult.projects.map(
          (project: ApiProject) => ({
            id: project.id,
            title: project.title,
            description: project.description ?? "",
            imageUrl: project.imageUrl,
            imageFile: null,
            liveUrl: project.liveUrl,
            githubUrl: project.githubUrl,
            technologyIds: project.technologies.map(
              (item) => item.technology.id
            ),
            featured: project.featured,
            status: project.status,
          })
        );

        setProjects(mappedProjects);
        setTechnologies(technologiesResult.data);
      } catch (error) {
        console.error("Failed to load projects page:", error);
        setError("Unable to load your projects. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  function handleCreateProject() {
    setEditingProject(null);
    setIsFormOpen(true);
  }

  function handleEditProject(id: string) {
    const project = projects.find((item) => item.id === id);

    if (!project) return;

    setEditingProject(project);
    setIsFormOpen(true);
  }

  async function handleDeleteProject(id: string) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this project? This action cannot be undone."
  );

  if (!confirmed) return;

  try {
    const response = await fetch(`/api/projects/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to delete project.");
    }

    // Update UI only after successful backend deletion
    setProjects((prev) =>
      prev.filter((project) => project.id !== id)
    );
  } catch (error) {
    console.error("Delete project error:", error);

    window.alert(
      error instanceof Error
        ? error.message
        : "Something went wrong while deleting the project."
    );
  }
}

  // Create or update project
  async function handleSubmitProject(
    data: ProjectFormData
  ): Promise<void> {
    let imageUrl = data.imageUrl;

    // 1. Upload image if a new file was selected
    if (data.imageFile) {
      const formData = new FormData();
      formData.append("file", data.imageFile);

      const uploadResponse = await fetch(
        "/api/projects/upload-image",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(
          uploadResult.error || "Image upload failed."
        );
      }

      imageUrl = uploadResult.url;
    }

    // 2. Create or update project
    const isEditing = Boolean(editingProject);

    const response = await fetch(
      isEditing
        ? `/api/projects/${editingProject!.id}`
        : "/api/projects",
      {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: data.title,
          description: data.description || null,
          imageUrl,
          liveUrl: data.liveUrl,
          githubUrl: data.githubUrl,
          technologyIds: data.technologyIds,
          featured: data.featured,
          status: data.status,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.error || "Failed to save project."
      );
    }

    // 3. Convert API response into frontend Project structure
    const savedProject: Project = {
      ...data,
      id: result.project.id,
      imageUrl: result.project.imageUrl,
      technologyIds: result.project.technologies.map(
        (item: { technology: TechnologyOption }) =>
          item.technology.id
      ),
    };

    // 4. Update local state
    if (isEditing) {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === savedProject.id
            ? savedProject
            : project
        )
      );
    } else {
      setProjects((prev) => [...prev, savedProject]);
    }

    setIsFormOpen(false);
    setEditingProject(null);
  }

  function handleCancelForm() {
    setIsFormOpen(false);
    setEditingProject(null);
  }

  return (
    <div className="space-y-8">
      <ProjectsHeader onCreateProject={handleCreateProject} />

      {isLoading ? (
        <div className="py-16 text-center text-zinc-400">
          Loading projects...
        </div>
      ) : error ? (
        <div className="py-16 text-center text-red-400">
          {error}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-700 px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-white">
            No projects yet
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            Start building your portfolio by adding your first project.
          </p>

          <button
            type="button"
            onClick={handleCreateProject}
            className="mt-5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500"
          >
            Add your first project
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              description={project.description}
              imageUrl={project.imageUrl}
              liveUrl={project.liveUrl}
              githubUrl={project.githubUrl}
              technologies={technologies
                .filter((technology) =>
                  project.technologyIds.includes(technology.id)
                )
                .map((technology) => technology.name)}
              featured={project.featured}
              status={project.status}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
            />
          ))}
        </div>
      )}

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white">
                {editingProject
                  ? "Edit Project"
                  : "Create Project"}
              </h2>

              <p className="mt-1 text-sm text-zinc-400">
                Add the details you want to showcase in your portfolio.
              </p>
            </div>

            <ProjectForm
              key={editingProject?.id ?? "new-project"}
              initialData={editingProject ?? undefined}
              technologies={technologies}
              onSubmit={handleSubmitProject}
              onCancel={handleCancelForm}
            />
          </div>
        </div>
      )}
    </div>
  );
}
