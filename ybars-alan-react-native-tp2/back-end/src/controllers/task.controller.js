import { TaskModel } from "../model/task.model.js"

export const getAllTasks= async(req, res)=> {
    try {
        const tasks = await TaskModel.find()
        return res.json(tasks)
    } catch (error) {
     return res.status(500).json({message: error.message})   
    }
}

export const createTask = async(req, res) => {
    try {
        const { title, description } = req.body
        console.log("Hola")
        const newTask = new TaskModel({ title, description })
        await newTask.save()
        return res.json(newTask)
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

export const findTaskById = async(req, res) => {  
    try {
        const { id } = req.params
        const task = await TaskModel.findById(id)
        if(!task) return res.status(404).json({message: "Task not found"})
        return res.json(task)
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

export const updateTask = async(req, res) => {
    try {
        const { id } = req.params
        const { title, description } = req.body
        const task = await TaskModel.findByIdAndUpdate(id, { title, description }, { new: true })
        if(!task) return res.status(404).json({message: "Task not found"})
        return res.json(task)
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}

export const deleteTask = async(req, res) => {
    try {
        const { id } = req.params
        const task = await TaskModel.findByIdAndDelete(id)
        if(!task) return res.status(404).json({message: "Task not found"})
        return res.json({message: "Task deleted successfully"})
    }
    catch (error) {
        return res.status(500).json({message: error.message})
    }
}