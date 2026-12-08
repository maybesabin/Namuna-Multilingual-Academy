import isAdmin from "../../../lib/auth";
import News from "../../../models/News";
import conectToDb from "../../../lib/db";
import { uploadImage } from "../../../lib/cloudinary";
import slugify from "slugify"

export const runtime = "nodejs";

const MAX_SIZE = 4 * 1024 * 1024; // 4MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];
const DEFAULT_IMAGE = "/fallback.jpg";

export async function POST(req: Request) {
    await conectToDb();

    if (!(await isAdmin())) {
        return Response.json({ message: "Unauthorized User" }, { status: 401 });
    }

    try {
        const formData = await req.formData();

        const title = formData.get("title") as string | null;
        const content = formData.get("content") as string | null;
        const category = formData.get("category") as string | null;
        const file = formData.get("image");

        if (!title || !content || !category) {
            return Response.json({ message: "Missing required fields" }, { status: 400 });
        }

        const isExisting = await News.findOne({ title, category });
        if (isExisting) {
            return Response.json({ message: "Similar news already exists" }, { status: 409 });
        }

        let imageUrl: string = DEFAULT_IMAGE;
        let imagePublicId: string | null = null;

        if (file instanceof File && file.size > 0) {
            if (!ALLOWED_TYPES.includes(file.type)) {
                return Response.json({ message: "Only JPG, PNG or JPEG allowed" }, { status: 400 });
            }
            if (file.size > MAX_SIZE) {
                return Response.json({ message: "Image must be under 4MB" }, { status: 400 });
            }

            const buffer = Buffer.from(await file.arrayBuffer());
            const result = await uploadImage(buffer, "news");
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const slug = slugify(title, {
            lower: true,
            strict: true
        })

        await News.create({
            title,
            content,
            category,
            image: imageUrl,
            imagePublicId,
            slug
        });

        return Response.json({ message: "News created successfully" }, { status: 201 });
    } catch {
        return Response.json({ message: "Something went wrong" }, { status: 500 });
    }
}

export async function GET(req: Request) {
    await conectToDb();

    try {
        const news = await News.find().sort({ createdAt: -1 });
        return Response.json(news, { status: 200 });
    } catch {
        return Response.json({ message: "Something went wrong" }, { status: 500 });
    }
}