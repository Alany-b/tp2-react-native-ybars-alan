import { Router } from "express"
import { createTask, deleteTask, findTaskById, getAllTasks, updateTask } from "../controllers/task.controller.js"

export const taskRouter = Router()

taskRouter.get("/tasks", getAllTasks)
taskRouter.post("/tasks", createTask)
taskRouter.get("/tasks/:id", findTaskById)
taskRouter.put("/tasks/:id", updateTask)
taskRouter.delete("/tasks/:id", deleteTask)