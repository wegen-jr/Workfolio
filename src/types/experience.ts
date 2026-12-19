
export interface Experience {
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
  createdAt: string;
  updatedAt: string;
}

export interface ExperienceFormData {
  organization: string;
  position: string;
  employmentType: string;
  location: string;
  description: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  displayOrder: number;
}
