// import express from "express";
// import authRoutes from "./routes/auth.routes";
// import todoRoutes from "./routes/todo.routes";
// import { swaggerSetup } from "./swagger";


// const app = express();
// app.use(express.json());

// swaggerSetup(app);    // to enable swagger to set in app

// app.use("/api/auth", authRoutes);
// app.use("/api/todos", todoRoutes);

// export default app;


import express from "express";
import authRoutes from "./routes/auth.routes";
import todoRoutes from "./routes/todo.routes";
import { swaggerSetup } from "./swagger";

const app = express();
app.use(express.json());

swaggerSetup(app); // to enable swagger to set in app

app.use("/api", authRoutes);
app.use("/api", todoRoutes);

export default app;
