import mongoose from 'mongoose';

const associatedWithSchema = new mongoose.Schema({
    assiatedWithHospitals: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital"
    },
    hoursSpent: {
        type: Number
    }
}, {timestamps: true})

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["F", "M", "O"]
    },
    salary: {
        type: Number,
        required: true
    },
    speciality: {
        type: String,
        required: true
    },
    qualification: {
        type: String,
        required: true
    },
    experienceInYears: {
        type: Number,
        required: true
    },
    associatedWith: [associatedWithSchema]
}, {timestamps: true})

export const Doctor = mongoose.model("Doctor", doctorSchema)