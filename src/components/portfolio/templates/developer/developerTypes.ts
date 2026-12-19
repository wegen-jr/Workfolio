
export type DeveloperTheme = "dark" | "light";

export interface DeveloperProfile {
  name: string;
  username: string;
  contactEmail: string | null;
  headline: string | null;
  bio: string | null;
  location: string | null;
  websiteUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

export interface DeveloperProject {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  technologies: string[];
  featured: boolean;
  category?: string;
}

export interface DeveloperTechnology {
  id: string;
  name: string;
  category: string;
  proficiency: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
}

export interface DeveloperExperience {
  id: string;
  jobTitle: string;
  company: string;
  location: string | null;
  employmentType: string | null;
  startDate: string | null;
  endDate: string | null;
  isCurrent: boolean;
  description: string | null;
}

export interface DeveloperEducation {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string | null;
  startDate: string | null;
  endDate: string | null;
  isCurrent: boolean;
  description: string | null;
}
