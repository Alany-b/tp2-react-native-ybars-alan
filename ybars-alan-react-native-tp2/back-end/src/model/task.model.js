import { model, Schema } from "mongoose";

const TaskSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    
        description: {
            type: String,
            required: true  
    }
})

export const TaskModel = model("Task", TaskSchema)