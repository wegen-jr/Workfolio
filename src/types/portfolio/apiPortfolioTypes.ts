export interface ApiProfile {
  username: string;
  fullName: string;
  contactEmail: string | null;
  headline: string | null;
  bio: string | null;
  location: string | null;
  avatarUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  websiteUrl: string | null;
}

export interface ApiProject {
  id: string;
  title: string;
  description: string;
  liveUrl: string | null;
  githubUrl: string | null;
  imageUrl: string | null;
  featured: boolean;
  displayOrder: number;
  technologies: ApiTechnology[];
}

export interface ApiSkill {
  id: string;
  proficiency: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  displayOrder: number;
  createdAt: string;
  technology: {
    id: string;
    name: string;
    slug: string;
    category: string;
  };
}

export interface ApiEducation {
  id: string;
  institution: string;
  qualification: string;
  fieldOfStudy: string | null;
  startDate: string | null;
  endDate: string | null;
  currentlyStudying: boolean;
  description: string | null;
  displayOrder: number;
}

export interface ApiExperience {
  id: string;
  organization: string;
  position: string;
  employmentType: string | null;
  location: string | null;
  description: string | null;
  startDate: string | null;
  endDate: string | null;
  currentlyWorking: boolean;
  displayOrder: number;
}

export interface ApiPortfolio {
  profile: ApiProfile;
  projects: ApiProject[];
  skills: ApiSkill[];
  education: ApiEducation[];
  experience: ApiExperience[];
}

export interface ApiPortfolioResponse {
  success: boolean;
  data: ApiPortfolio;
}
export interface ApiTechnology {
  name: string;
  slug: string;
  category: string;
}

