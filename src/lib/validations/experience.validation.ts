
import { z } from "zod";

const optionalText = (maxLength: number) =>
  z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === ""
        ? undefined
        : value,
    z.string().trim().max(maxLength).optional()
  );

const optionalDate = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.coerce.date().nullable().optional()
);

const experienceFields = {
  organization: z.string().trim().min(2).max(150),
  position: z.string().trim().min(2).max(100),
  employmentType: optionalText(50),
  location: optionalText(100),
  description: optionalText(1000),
  startDate: optionalDate,
  endDate: optionalDate,
  currentlyWorking: z.boolean().optional(),
  displayOrder: z.number().int().min(0).optional(),
};

export const validateExperienceDates = (data: {
  startDate?: Date | null;
  endDate?: Date | null;
  currentlyWorking?: boolean;
}) => {
  if (data.currentlyWorking && data.endDate) return false;

  if (data.startDate && data.endDate) {
    return data.endDate >= data.startDate;
  }

  return true;
};

export const createExperienceSchema = z
  .object(experienceFields)
  .refine(validateExperienceDates, {
    message: "Invalid experience dates.",
    path: ["endDate"],
  });

export const updateExperienceSchema = z
  .object(experienceFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided."
  )
  .refine(validateExperienceDates, {
    message: "Invalid experience dates.",
    path: ["endDate"],
  });

export type CreateExperienceInput = z.infer<
  typeof createExperienceSchema
>;

export type UpdateExperienceInput = z.infer<
  typeof updateExperienceSchema
>;
