
export interface Education {
  id: string;
  institution: string;
  qualification: string;
  fieldOfStudy: string | null;
  startDate: string | null;
  endDate: string | null;
  currentlyStudying: boolean;
  description: string | null;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface EducationFormData {
  institution: string;
  qualification: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  currentlyStudying: boolean;
  description: string;
  displayOrder: number;
}
