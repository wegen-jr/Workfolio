
import { z } from "zod";

const optionalUrl = z.preprocess(
  (value) =>
    typeof value === "string" && value.trim() === ""
      ? null
      : value,
  z.string().trim().url("Invalid URL").nullable().optional()
);

const optionalText = (maxLength: number) =>
  z.preprocess(
    (value) =>
      typeof value === "string" && value.trim() === ""
        ? null
        : value,
    z.string().trim().max(maxLength).nullable().optional()
  );

const technologyIdsSchema = z
  .array(z.string().min(1))
  .max(20)
  .refine((ids) => new Set(ids).size === ids.length, {
    message: "Duplicate technologies are not allowed.",
  });

export const createProjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: optionalText(1000),
  liveUrl: optionalUrl,
  githubUrl: optionalUrl,
  imageUrl: optionalUrl,

  featured: z.boolean().optional(),
  displayOrder: z.number().int().min(0).optional(),

  status: z
    .enum(["DRAFT", "PUBLISHED", "UNPUBLISHED"])
    .optional(),

  technologyIds: technologyIdsSchema.optional(),
});

export const updateProjectSchema = createProjectSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided."
  );

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
