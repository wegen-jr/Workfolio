
import { prisma } from "@/lib/prisma";
import type {
  CreateEducationInput,
  UpdateEducationInput,
} from "@/lib/validations/education.validation";

export const createEducation = async (
  userId: string,
  data: CreateEducationInput
) => {
  return prisma.education.create({
    data: {
      ...data,
      userId,
    },
  });
};

export const getEducations = async (userId: string) => {
  return prisma.education.findMany({
    where: { userId },
    orderBy: { displayOrder: "asc" },
  });
};

export const getEducationById = async (
  userId: string,
  educationId: string
) => {
  return prisma.education.findFirst({
    where: {
      id: educationId,
      userId,
    },
  });
};

export const updateEducation = async (
  userId: string,
  educationId: string,
  data: UpdateEducationInput
) => {
  const result = await prisma.education.updateMany({
    where: {
      id: educationId,
      userId,
    },
    data,
  });

  if (result.count === 0) {
    throw new Error("Education record not found.");
  }

  return getEducationById(userId, educationId);
};

export const deleteEducation = async (
  userId: string,
  educationId: string
) => {
  const result = await prisma.education.deleteMany({
    where: {
      id: educationId,
      userId,
    },
  });

  if (result.count === 0) {
    throw new Error("Education record not found.");
  }

  return { message: "Education record deleted successfully." };
};
