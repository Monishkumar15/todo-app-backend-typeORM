import { Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Todo } from "../entity/Todo";
import { AuthRequest } from "../middleware/auth.middleware";
import { User } from "../entity/User";


// src/controllers/todo.controller.ts

const VALID_STATUS = ["todo", "in-progress", "done"];

// export const createTodo = async (req: Request, res: Response) => {
//   try {
//     const userId = getUserIdFromToken(req);

//     if (!userId) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }

//     const { title, discription, status = "todo" } = req.body;

//     if (!title) {
//       return res.status(400).json({ message: "Title is required" });
//     }

//     if (status && !VALID_STATUS.includes(status)) {
//       return res.status(400).json({ message: "Invalid status" });
//     }

//     const userRepo = AppDataSource.getRepository(User);
//     const todoRepo = AppDataSource.getRepository(Todo);

//     const user = await userRepo.findOneBy({ id: userId });
//     if (!user) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }

//     const todo = todoRepo.create({
//       title,
//       discription,
//       status,
//       user,
//     });

//     await todoRepo.save(todo);

//     return res.status(201).json(todo);

//   } catch (error) {
//     console.error("Create todo error:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };
export const createTask = async (req: AuthRequest, res: Response) => {
  const { title, discription, status = "todo" } = req.body;

  if (!title) return res.status(400).json({ message: "Title required" });
  if (!VALID_STATUS.includes(status))
    return res.status(400).json({ message: "Invalid status" });

  const user = await AppDataSource.getRepository(User).findOneBy({
    id: req.userId,
  });

  const task = AppDataSource.getRepository(Todo).create({
    title,
    discription,
    status,
    user: user!,
  });

  await AppDataSource.getRepository(Todo).save(task);
  return res.status(201).json(task);
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const repo = AppDataSource.getRepository(Todo);
  const todos = await repo.find({
    where: { user: { id: req.userId } }
  });
  res.json(todos);
};

// export const getTasks = async (req: AuthRequest, res: Response) => {
//   const tasks = await AppDataSource.getRepository(Todo).find({
//     where: { user: { id: req.userId } },
//   });
//   return res.status(200).json(tasks);
// };

// export const getTaskById = async (req: AuthRequest, res: Response) => {
//   const task = await AppDataSource.getRepository(Todo).findOne({
//     where: { id: Number(req.params.id) },
//     relations: ["user"],
//   });

//   if (!task) return res.status(404).json({ message: "Task not found" });
//   if (task.user.id !== req.userId)
//     return res.status(403).json({ message: "Forbidden You are not allowed to access this task" });

//   return res.status(200).json(task);
// };

export const getTaskById = async (req: AuthRequest, res: Response) => {
  try {
    const taskId = Number(req.params.id);
    const userId = req.userId;

    // 1️⃣ Validate task id
    if (isNaN(taskId)) {
      return res.status(400).json({ message: "Invalid task id" });
    }

    // 2️⃣ Fetch task with owner
    const task = await AppDataSource.getRepository(Todo).findOne({
      where: { id: taskId },
      relations: ["user"],
    });

    // 3️⃣ Task not found
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // 4️⃣ Ownership check (Forbidden)
    if (task.user.id !== userId) {
      return res.status(403).json({
        message: "You are not allowed to access this task",
      });
    }

    // 5️⃣ Success
    return res.status(200).json(task);

  } catch (error) {
    console.error("GET TASK ERROR:", error);
    return res.status(500).json({
      message: "Failed to fetch task",
    });
  }
};


export const updateTask = async (req: AuthRequest, res: Response) => {
  const repo = AppDataSource.getRepository(Todo);
  const task = await repo.findOne({
    where: { id: Number(req.params.id) },
    relations: ["user"],
  });
//   console.log(task);
  
  if (!task) return res.status(404).json({ message: "Not found" });
  if (task.user.id !== req.userId)
    return res.status(403).json({ message: "Forbidden" });

  const { title, discription, status } = req.body;
  if (status && !VALID_STATUS.includes(status))
    return res.status(400).json({ message: "Invalid status" });

  Object.assign(task, { title, discription, status });
  await repo.save(task);

  return res.status(200).json(task);
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const repo = AppDataSource.getRepository(Todo);
  const task = await repo.findOne({
    where: { id: Number(req.params.id) },
    relations: ["user"],
  });

  if (!task) return res.status(404).json({ message: "Not found" });
  if (task.user.id !== req.userId)
    return res.status(403).json({ message: "Forbidden" });

  await repo.remove(task);
  return res.status(204).send();
};
