import "reflect-metadata";
import { DataSource } from "typeorm";
import "dotenv/config";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: true,
  logging: true,
  ssl: {
    rejectUnauthorized: false,
  },
  entities: ["src/entities/**/*.{ts,js}"], 
  migrations: ["src/migration/**/*.{ts,js}"],
  subscribers: ["src/subscriber/**/*.{ts,js}"],
});
