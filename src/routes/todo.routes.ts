// import { Router } from "express";
// import { createTodo, getTodos } from "../controller/todo.controller";
// import { authMiddleware } from "../middleware/auth.middleware";

// const router = Router();
// router.use(authMiddleware);
// router.post("/", createTodo);
// router.get("/", getTodos);

// export default router;



import { Router } from "express";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controller/todo.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();
router.use(authMiddleware);

router.post("/tasks", createTask);
router.get("/tasks", getTasks);
router.get("/tasks/:id", getTaskById);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);

export default router;
