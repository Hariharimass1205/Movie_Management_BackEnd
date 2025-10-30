import express from "express";
import cors from "cors";
import movieRoutes from "./routes/movies";
import { AppDataSource } from "./data-source";
import authRouter from './routes/authRouter'
const app = express();
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use("/api/movies", movieRoutes);
app.use("/api/auth", authRouter);
AppDataSource.initialize().then(() => {
  app.listen(4000, () => console.log("Server on http://localhost:4000"));
}).catch(err => console.error(err));
