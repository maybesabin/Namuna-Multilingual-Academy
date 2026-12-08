import connectToDb from "@/lib/db";
import News from "@/models/News";

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
    try {
        const { slug } = await params;

        await connectToDb();

        const news = await News.findOne({ slug });

        if (!news) return Response.json({ message: "News not found." }, { status: 401 })

        return Response.json(news, { status: 201 })
    } catch (error) {
        return Response.json({ message: "Something went wrong" }, { status: 500 });
    }
}