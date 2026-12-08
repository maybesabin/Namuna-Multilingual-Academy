import { News } from "@/app/services/news.service";
import formatDate from "@/lib/formatDate";
import Image from "next/image";
import Link from "next/link";

const NewsCard = ({
    image,
    category,
    createdAt,
    title,
    content,
    slug
}: News) => {

    const truncateText = (text: string, limit = 150) => {
        return text.length > limit ? text.slice(0, limit) + "..." : text;
    }

    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-56">
                <Image
                    src={image}
                    alt={title}
                    width={500}
                    height={500}
                    className="object-cover w-full h-full"
                />
            </div>

            <div className="md:p-6 p-4">
                <div className="mb-4 flex items-center justify-between">
                    <span className="rounded-md bg-blue-700 px-3 py-1 text-xs font-medium text-white">
                        {category}
                    </span>

                    <span className="md:text-sm text-xs text-slate-500">
                        {formatDate(createdAt)}
                    </span>
                </div>

                <Link
                    href={`/news/${slug}`}
                    className="cursor-pointer md:text-xl text-sm font-semibold text-slate-900 transition-colors hover:text-blue-700"
                >
                    {title}
                </Link>

                <p className="mt-3 text-slate-600 md:leading-7 md:text-sm text-xs">
                    {truncateText(content)}
                </p>
            </div>
        </article>
    );
};

export default NewsCard;