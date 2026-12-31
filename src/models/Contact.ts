import mongoose from "mongoose";

export const SUBJECTS = [
    "admissions_inquiry",
    "general_feedback",
    "academic_question",
    "other",
] as const;

const ContactSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true, trim: true },
        phoneNumber: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, lowercase: true },
        subject: { type: String, required: true, enum: SUBJECTS },
        message: {
            type: String,
            required: true,
            trim: true,
            validate: {
                validator: (v: string) => v.trim().split(/\s+/).length <= 500,
                message: "Message cannot exceed 500 words",
            },
        },
    },
    { timestamps: true }
);

if (mongoose.models.Contact) {
    delete mongoose.models.Contact
}

const Contact = mongoose.model("Contact", ContactSchema)

export default Contact