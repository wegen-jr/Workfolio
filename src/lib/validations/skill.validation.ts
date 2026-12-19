import { z } from "zod";

export const createSkillSchema = z.object({
  technologyId: z.string().min(1, "Technology is required."),
  proficiency: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  displayOrder: z.number().int().min(0).optional(),
});

export const updateSkillSchema = z
  .object({
    proficiency: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]).optional(),
    displayOrder: z.number().int().min(0).optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided."
  );

export type CreateSkillInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillInput = z.infer<typeof updateSkillSchema>;