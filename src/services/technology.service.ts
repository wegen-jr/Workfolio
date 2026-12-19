
import { prisma } from "@/lib/prisma";

interface GetTechnologiesOptions {
  search?: string;
  category?: string;
}

export const getTechnologies = async ({
  search,
  category,
}: GetTechnologiesOptions = {}) => {
  return prisma.technology.findMany({
    where: {
      ...(search && {
        name: {
          contains: search,
          mode: "insensitive",
        },
      }),
      ...(category && {
        category: {
          equals: category,
          mode: "insensitive",
        },
      }),
    },
    select: {
      id: true,
      name: true,
      slug: true,
      category: true,
    },
    orderBy: [
      { category: "asc" },
      { name: "asc" },
    ],
  });
};

export const getTechnologyCategories = async () => {
  const results = await prisma.technology.findMany({
    distinct: ["category"],
    select: {
      category: true,
    },
    orderBy: {
      category: "asc",
    },
  });

  return results.map((item) => item.category);
};
