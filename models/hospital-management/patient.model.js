import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    diagosedWith: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        enum: ["M", "F", "O"],
        required: true
    },
    address: {
        type: String
    },
    bloodGroup: {
        type: String,
        enum: ["O", "A", "B", "AB", "A-", "B-", "AB-"]
    },
    admittedIn: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital"
    }
}, {timestamps: true});

export const Patient = mongoose.model('Patient', patientSchema)