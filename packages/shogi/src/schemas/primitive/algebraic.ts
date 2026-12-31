import { z } from "zod";

export const positionSchema = z.object({
  x: z.number(),
  y: z.number()
});
export type Position = z.infer<typeof positionSchema>;

export const shogiPositionSchema = z.object({
  file: z.number().min(1).max(9),
  rank: z.number().min(1).max(9)
});
export type ShogiPosition = z.infer<typeof shogiPositionSchema>;
