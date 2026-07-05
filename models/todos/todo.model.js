import mongoose from 'mongoose'

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        color: String
    },
    subtodos: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubTodo"
    }],
    completed: {
        type: Boolean,
        default: false
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})

//during model creation in mongodb the naming convention is "todos" -> pluralize the name and use lowercase
export const Todo = mongoose.model("Todo", todoSchema)

