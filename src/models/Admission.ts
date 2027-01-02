import mongoose from "mongoose";

const grades = ["nursery", "lkg", "ukg", "1", "2", "3"];
const text = { type: String, trim: true };
const required = { ...text, required: true };

const AdmissionSchema = new mongoose.Schema(
    {
        status: {
            type: String,
            enum: ["new", "in_review", "accepted", "rejected"],
            default: "new",
        },
        student: {
            fullName: required,
            dateOfBirth: { type: Date, required: true },
            gender: { ...required, enum: ["male", "female", "other"] },
            photoUrl: required,
        },
        guardian: {
            fullName: required,
            relationship: { ...required, enum: ["father", "mother", "other"] },
            phone: required,
            email: { ...text, lowercase: true },
            address: required,
        },
        academic: {
            gradeApplyingFor: { ...required, enum: grades },
            currentSchool: text,
        },
    },
    { timestamps: true }
);

if (mongoose.models.Admission) {
    delete mongoose.models.Admission
}

const Admission = mongoose.model("Admission", AdmissionSchema)

export default Admission