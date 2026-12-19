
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
  (value) =>
    value === "" || value === null ? undefined : value,
  z.coerce.date().optional()
);

const educationFields = {
  institution: z.string().trim().min(2).max(150),
  qualification: z.string().trim().min(2).max(100),
  fieldOfStudy: optionalText(100),
  startDate: optionalDate,
  endDate: optionalDate,
  currentlyStudying: z.boolean().optional(),
  description: optionalText(1000),
  displayOrder: z.number().int().min(0).optional(),
};

const validateEducationDates = (data: {
  startDate?: Date;
  endDate?: Date;
  currentlyStudying?: boolean;
}) => {
  if (data.currentlyStudying && data.endDate) return false;

  if (data.startDate && data.endDate) {
    return data.endDate >= data.startDate;
  }

  return true;
};

export const createEducationSchema = z
  .object(educationFields)
  .refine(validateEducationDates, {
    message: "Invalid education dates.",
    path: ["endDate"],
  });

export const updateEducationSchema = z
  .object(educationFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided."
  )
  .refine(validateEducationDates, {
    message: "Invalid education dates.",
    path: ["endDate"],
  });

export type CreateEducationInput = z.infer<typeof createEducationSchema>;
export type UpdateEducationInput = z.infer<typeof updateEducationSchema>;
