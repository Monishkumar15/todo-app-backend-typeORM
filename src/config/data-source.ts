// data-source.ts → database

import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entity/User";
import { Todo } from "../entity/Todo";
import { env } from "./env";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.DB_HOST,
  port: Number(env.DB_PORT),
  username: env.DB_USERNAME,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  synchronize: true,
  logging: false,
  entities: [User, Todo]
});
