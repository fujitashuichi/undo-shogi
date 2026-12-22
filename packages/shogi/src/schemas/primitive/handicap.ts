import { z } from "zod";

export const handicapSchema = z.enum([
  "rookHandicap", "bishopHandicap", "lanceHandicap",
  "twoPieceHandicap",
  "fourPieceHandicap",
  "sixPieceHandicap",
  "eightPieceHandicap",
  "tenPieceHandicap"
])
export type Handicap = z.infer<typeof handicapSchema>;
