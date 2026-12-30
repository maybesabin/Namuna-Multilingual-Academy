import isAdmin from "@/lib/auth";
import connectToDb from "@/lib/db";
import Contact from "@/models/Contact";
import { NextResponse } from "next/server";

const SUBJECTS = [
    "admissions_inquiry",
    "general_feedback",
    "academic_question",
    "other",
];

export async function POST(request: Request) {
    await connectToDb()
    try {
        const { fullName, phoneNumber, email, subject, message } = await request.json();


        const isExist = await Contact.findOne({ fullName, email })

        if (isExist) return NextResponse.json({ message: "Similar form already submitted" }, { status: 400 })

        if (!SUBJECTS.includes(subject)) {
            return NextResponse.json({ error: "Invalid subject" }, { status: 400 });
        }

        const wordCount = String(message ?? "").trim().split(/\s+/).filter(Boolean).length;

        if (wordCount > 500) {
            return NextResponse.json(
                { error: "Message cannot exceed 500 words" },
                { status: 400 }
            );
        }

        await Contact.create({
            fullName,
            phoneNumber,
            email,
            subject,
            message
        })

        return NextResponse.json({ message: "Form submitted successfully" }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Something went wrong" }, { status: 500 })
    }
}

export async function GET(request: Request) {
    await connectToDb()
    try {
        if (!(await isAdmin())) {
            return Response.json({ message: "Unauthorized User" }, { status: 401 });
        }

        const contacts = await Contact.find().select("fullName phoneNumber email message subject")
        return NextResponse.json({ contacts }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "Something went wrong" }, { status: 500 })
    }
}