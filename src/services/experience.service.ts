
import { prisma } from "@/lib/prisma";
import type {
  CreateExperienceInput,
  UpdateExperienceInput,
} from "@/lib/validations/experience.validation";
import { validateExperienceDates } from "@/lib/validations/experience.validation";

export const createExperience = async (
  userId: string,
  data: CreateExperienceInput
) => {
  return prisma.experience.create({
    data: {
      ...data,
      userId,
    },
  });
};

export const getExperiences = async (userId: string) => {
  return prisma.experience.findMany({
    where: { userId },
    orderBy: { displayOrder: "asc" },
  });
};

export const getExperienceById = async (
  userId: string,
  experienceId: string
) => {
  return prisma.experience.findFirst({
    where: {
      id: experienceId,
      userId,
    },
  });
};

export const updateExperience = async (
  userId: string,
  experienceId: string,
  data: UpdateExperienceInput
) => {
  const existingExperience = await prisma.experience.findFirst({
    where: {
      id: experienceId,
      userId,
    },
  });

  if (!existingExperience) {
    throw new Error("Experience record not found.");
  }

  const combinedData = {
    startDate: data.startDate !== undefined
      ? data.startDate
      : existingExperience.startDate,
    endDate: data.endDate !== undefined
      ? data.endDate
      : existingExperience.endDate,
    currentlyWorking: data.currentlyWorking !== undefined
      ? data.currentlyWorking
      : existingExperience.currentlyWorking,
  };

  if (!validateExperienceDates(combinedData)) {
    throw new Error("Invalid experience dates.");
  }

  const result = await prisma.experience.updateMany({
    where: {
      id: experienceId,
      userId,
    },
    data,
  });

  if (result.count === 0) {
    throw new Error("Experience record not found.");
  }

  return getExperienceById(userId, experienceId);
};

export const deleteExperience = async (
  userId: string,
  experienceId: string
) => {
  const result = await prisma.experience.deleteMany({
    where: {
      id: experienceId,
      userId,
    },
  });

  if (result.count === 0) {
    throw new Error("Experience record not found.");
  }

  return { message: "Experience record deleted successfully." };
};
