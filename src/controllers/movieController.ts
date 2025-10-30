import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../data-source";
import { Movie } from "../entities/Movie";
import { createMovieSchema, updateMovieSchema } from "../validation/movieSchema";
import { ZodError } from "zod";

const repo = () => AppDataSource.getRepository(Movie);

export const createMovie = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log(req.body,"request body");
    const parsed = createMovieSchema.parse(req.body);
    const movie = repo().create(parsed);
    const saved = await repo().save(movie);
    res.status(201).json(saved);
  } catch (err) {
    if (err instanceof ZodError) return res.status(400).json({ errors: err.flatten() });
    next(err);
  }
};

export const getMovies = async (req: Request, res: Response, next: NextFunction) => {
  const page = Math.max(parseInt((req.query.page as string) || "1"), 1);
  const limit = Math.min(parseInt((req.query.limit as string) || "20"), 100);
  const skip = (page - 1) * limit;

  try {
    const [items, total] = await repo().findAndCount({
      order: { createdAt: "DESC" },
      skip,
      take: limit,
    });
    res.json({ items, meta: { total, page, limit, hasMore: skip + items.length < total }});
  } catch (err) {
    next(err);
  }
};

export const updateMovie = async (req, res, next) => {
  const id = Number(req.params.id);
  try {
    const parsed = updateMovieSchema.parse(req.body);
    const movie = await repo().findOneBy({ id });
    if (!movie) return res.status(404).json({ message: "Not found" });
    repo().merge(movie, parsed);
    const saved = await repo().save(movie);
    res.json(saved);
  } catch (err) {
    if (err instanceof ZodError) return res.status(400).json({ errors: err.flatten() });
    next(err);
  }
};

export const deleteMovie = async (req, res, next) => {
  const id = Number(req.params.id);
  try {
    const result = await repo().delete(id);
    if (result.affected && result.affected > 0) return res.json({ success: true });
    return res.status(404).json({ message: "Not found" });
  } catch (err) {
    next(err);
  }
};
