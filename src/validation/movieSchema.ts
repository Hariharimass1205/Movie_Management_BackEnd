import { z } from "zod";

export const createMovieSchema = z.object({
  title: z.string().min(1, "Title is required"),
  type: z.enum(["Movie", "TV Show"]).optional().default("Movie"),
  director: z.string().min(1, "Director is required"),
  budget: z.string().optional(),
  location: z.string().optional(),
  duration: z.string().optional(),
  year: z.string().optional(),
});

export const updateMovieSchema = createMovieSchema.partial();
