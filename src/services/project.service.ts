
import { prisma } from "@/lib/prisma";
import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "@/lib/validations/project.validation";

// CREATE PROJECT
export const createProject = async (
  userId: string,
  data: CreateProjectInput
) => {
  const { technologyIds, ...projectData } = data;

  return prisma.project.create({
    data: {
      ...projectData,
      userId,
      technologies: {
        create: technologyIds?.map((technologyId) => ({
          technology: {
            connect: { id: technologyId },
          },
        })),
      },
    },
    include: {
      technologies: {
        include: {
          technology: true,
        },
      },
    },
  });
};

// GET ALL USER PROJECTS
export const getProjects = async (userId: string) => {
  return prisma.project.findMany({
    where: { userId },
    include: {
      technologies: {
        include: {
          technology: true,
        },
      },
    },
    orderBy: [
      { displayOrder: "asc" },
      { createdAt: "desc" },
    ],
  });
};

// GET SINGLE PROJECT
export const getProjectById = async (
  userId: string,
  projectId: string
) => {
  return prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
    include: {
      technologies: {
        include: {
          technology: true,
        },
      },
    },
  });
};

// UPDATE PROJECT
export const updateProject = async (
  userId: string,
  projectId: string,
  data: UpdateProjectInput
) => {
  const { technologyIds, ...projectData } = data;

  const existingProject = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
    select: { id: true },
  });

  if (!existingProject) {
    throw new Error("Project not found.");
  }

  return prisma.project.update({
    where: { id: projectId,userId },
    data: {
      ...projectData,
      ...(technologyIds !== undefined && {
        technologies: {
          deleteMany: {},
          create: technologyIds.map((technologyId) => ({
            technology: {
              connect: { id: technologyId },
            },
          })),
        },
      }),
    },
    include: {
      technologies: {
        include: {
          technology: true,
        },
      },
    },
  });
};

// DELETE PROJECT
export const deleteProject = async (
  userId: string,
  projectId: string
) => {
  const result = await prisma.project.deleteMany({
    where: {
      id: projectId,
      userId,
    },
  });

  if (result.count === 0) {
    throw new Error("Project not found.");
  }

  return { message: "Project deleted successfully." };
};
