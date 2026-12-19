
import { getPublicPortfolio } from "@/services/portfolio.service";

import type {
  DeveloperProfile,
  DeveloperProject,
  DeveloperTechnology,
  DeveloperEducation,
  DeveloperExperience,
} from "./developerTypes";

type PublicPortfolio = NonNullable<
  Awaited<ReturnType<typeof getPublicPortfolio>>
>;

// Profile
export const adaptDeveloperProfile = (
  profile: PublicPortfolio["profile"]
): DeveloperProfile => ({
  name: profile.fullName,
  username: profile.username,
  contactEmail: profile.contactEmail,
  headline: profile.headline,
  bio: profile.bio,
  location: profile.location,
  websiteUrl: profile.websiteUrl,
  githubUrl: profile.githubUrl,
  linkedinUrl: profile.linkedinUrl,
});

// Projects
export const adaptDeveloperProjects = (
  projects: PublicPortfolio["projects"]
): DeveloperProject[] =>
  projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    imageUrl: project.imageUrl,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    technologies: project.technologies.map(
      (technology) => technology.name
    ),
    featured: project.featured,
  }));

// Skills → Developer technologies
export const adaptDeveloperTechnologies = (
  skills: PublicPortfolio["skills"]
): DeveloperTechnology[] =>
  skills.map((skill) => ({
    id: skill.id,
    name: skill.technology.name,
    category: skill.technology.category,
    proficiency: skill.proficiency,
  }));

// Education
export const adaptDeveloperEducation = (
  education: PublicPortfolio["education"]
): DeveloperEducation[] =>
  education.map((item) => ({
    id: item.id,
    institution: item.institution,
    degree: item.qualification,
    fieldOfStudy: item.fieldOfStudy,
    startDate: item.startDate?.toISOString() ?? null,
    endDate: item.endDate?.toISOString() ?? null,
    isCurrent: item.currentlyStudying,
    description: item.description,
  }));

// Experience
export const adaptDeveloperExperience = (
  experiences: PublicPortfolio["experience"]
): DeveloperExperience[] =>
  experiences.map((item) => ({
    id: item.id,
    jobTitle: item.position,
    company: item.organization,
    location: item.location,
    employmentType: item.employmentType,
    startDate: item.startDate?.toISOString() ?? null,
    endDate: item.endDate?.toISOString() ?? null,
    isCurrent: item.currentlyWorking,
    description: item.description,
  }));
