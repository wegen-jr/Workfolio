
import { prisma } from "@/lib/prisma";
import type { CreateProfileInput } from "@/lib/validations/profile.validation";
import type { UpdateProfileInput } from "@/lib/validations/profile.validation";
export const createProfile = async (
  userId: string,
  data: CreateProfileInput
) => {
  const isUserExists = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true }
  });

  if (!isUserExists) {
    throw new Error("User not found.");
  }

  const isProfileExists = await prisma.profile.findUnique({
    where: { userId }
  });

  if (isProfileExists) {
    throw new Error("Profile already exists for this user.");
  }

  const isUsernameTaken = await prisma.profile.findUnique({
    where: { username: data.username }
  });

  if (isUsernameTaken) {
    throw new Error("Username is already taken.");
  }

  return prisma.profile.create({
    data: {
      ...data,
      userId
    }
  });
};
export const getProfile =async (userId: string)=>{
    const profile= await prisma.profile.findUnique({
        where:{userId}
    })
    return profile;
}

export const updateProfile = async (
  userId: string,
  data: UpdateProfileInput
) => {
  if (data.username) {
    const isUsernameTaken = await prisma.profile.findFirst({
      where: {
        username: data.username,
        userId: { not: userId },
      },
    });

    if (isUsernameTaken) {
      throw new Error("This username is taken. Please choose another.");
    }
  }

  return prisma.profile.update({
    where: { userId },
    data,
  });
};
