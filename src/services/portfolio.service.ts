import { prisma } from "@/lib/prisma";

export const getPublicPortfolio = async (username: string) => {
  const portfolio = await prisma.profile.findUnique({
    where: {
      username,
    },

    include: {
      user: {
        select: {
          projects: {
            where: {
              status: "PUBLISHED",
            },
            orderBy: {
              displayOrder: "asc",
            },
            select: {
              id: true,
              title: true,
              description: true,
              liveUrl: true,
              githubUrl: true,
              imageUrl: true,
              featured: true,
              displayOrder: true,

              technologies: {
                select: {
                  technology: {
                    select: {
                      name: true,
                      slug: true,
                      category: true,
                    },
                  },
                },
              },
            },
          },

          skills: {
            orderBy: {
              displayOrder: "asc",
            },
            select: {
              id: true,
              displayOrder: true,
              proficiency: true,
              technology:true,
              
            },
          },

          educations: {
            orderBy: {
              displayOrder: "asc",
            },
            select: {
              id: true,
              institution: true,
              qualification: true,
              fieldOfStudy: true,
              startDate: true,
              endDate: true,
              currentlyStudying: true,
              description: true,
              displayOrder: true,
            },
          },

          experiences: {
            orderBy: {
              displayOrder: "asc",
            },
            select: {
              id: true,
              organization: true,
              position: true,
              employmentType: true,
              location: true,
              description: true,
              startDate: true,
              endDate: true,
              currentlyWorking: true,
              displayOrder: true,
            },
          },
        },
      },
    },
  });

  if (!portfolio) {
    return null;
  }

  const {
    id,
    userId,
    createdAt,
    updatedAt,
    user,
    ...profile
  } = portfolio;

  return {
    profile,

    projects: user.projects.map((project) => ({
      ...project,
      technologies: project.technologies.map(
        (item) => item.technology
      ),
    })),

    skills: user.skills,
    education: user.educations,
    experience: user.experiences,
  };
};
