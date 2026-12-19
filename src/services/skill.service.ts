
import { prisma } from "@/lib/prisma";
import type {
  CreateSkillInput,
  UpdateSkillInput,
} from "@/lib/validations/skill.validation";

export const createSkill = async (
  userId: string,
  data: CreateSkillInput
) => {
  return prisma.skill.create({
    data: {
      ...data,
      userId,
    },
    include:{
      technology:true
    }
  });
};

export const getSkills = async (userId: string) => {
  return prisma.skill.findMany({
    where: { userId },
    include: {
      technology: true,
    },
    orderBy: [
      { displayOrder: "asc" },
      { createdAt: "asc" },
    ],
  });
};
export const getSkillById = async (
  userId: string,
  skillId: string
) => {
  return prisma.skill.findFirst({
    where: {
      id: skillId,
      userId,
    },
    include:{
      technology:true
    }
  });
};

export const updateSkill = async (
  userId: string,
  skillId: string,
  data: UpdateSkillInput
) => {
  const result = await prisma.skill.updateMany({
    where: {
      id: skillId,
      userId,
    },
    data,
  });

  if (result.count === 0) {
    throw new Error("Skill not found.");
  }

  return getSkillById(userId, skillId);
};

export const deleteSkill = async (
  userId: string,
  skillId: string
) => {
  const result = await prisma.skill.deleteMany({
    where: {
      id: skillId,
      userId,
    },
  });

  if (result.count === 0) {
    throw new Error("Skill not found.");
  }

  return { message: "Skill deleted successfully." };
};
