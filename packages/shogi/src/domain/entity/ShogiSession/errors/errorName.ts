import { valueObjectErrorNameSchema } from "#/domain/value-object/errors/entityErrorNameSchema.js";
import { z } from "zod";


export const shogiErrorNameSchema = z.enum([
  ...valueObjectErrorNameSchema.options,
  "INTERNAL_ERROR"
]);
export type ShogiErrorName = z.infer<typeof shogiErrorNameSchema>;
