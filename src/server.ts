import app from "./app";
import { AppDataSource } from "./config/data-source";
import { env } from "./config/env";

AppDataSource.initialize().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
  });
}).catch((err) => {
    console.error("Database connection failed", err);
});
