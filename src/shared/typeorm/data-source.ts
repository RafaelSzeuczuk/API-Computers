import "reflect-metadata";
import path from "node:path";
import { DataSource } from "typeorm";
import Computer from "@modules/computers/typeorm/entities/Computer";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5433,
  username: "postgres",
  password: "docker",
  database: "api_computers",
  synchronize: true,
  logging: true,
  entities: [Computer],
  migrations: [path.join(__dirname, "migrations", "*.ts")],
});
