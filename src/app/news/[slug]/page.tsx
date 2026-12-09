"use client"

import { useNewsBySlug } from "@/app/hooks/news";
import ShareArticle from "@/app/news/components/ShareArticle";
import { ArrowLeft, Calendar, Dot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import test from "../../../../public/classwork.jpg"
import formatDate from "@/lib/formatDate";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

const page = () => {

    const { slug } = useParams<{ slug: string }>()
    const { data, isError, isLoading } = useNewsBySlug(slug);

    if (isLoading) return <LoadingState />
    if (isError) {
        <ErrorState
            title="Failed to load article"
            message="We couldn't retrieve this article. Please try again later."
            backUrl="/news"
            backLabel="Back to news"
        />
    }
    if (!data) {
        return (
            <ErrorState
                title="Article not found"
                message="This article doesn't exist or may have been removed."
                backUrl="/news"
                backLabel="Back to news"
            />
        );
    }

    const firstSentence = data.content.split(".")[0] + ".";

    return (
        <div className="w-full flex flex-col items-start gap-6 lg:mt-0 -mt-8">

            {/* Header */}
            <Link href={'/news'} className="flex items-center gap-2">
                <ArrowLeft className="md:size-3.5 size-2.5" />
                <h6 className="md:text-sm text-xs">All News</h6>
            </Link>

            <div className="flex items-center md:gap-2">
                <div className="bg-blue-100 md:px-3 px-2 md:py-1.5 py-1 md:text-sm text-xs rounded-full text-blue-900 uppercase">
                    {data.category}
                </div>
                <Dot color="gray" />
                <div className="flex items-center md:gap-2 gap-1">
                    <Calendar className="md:size-3.5 size-2.5" />
                    <p className="md:text-sm text-xs">{formatDate(data.createdAt)}</p>
                </div>
            </div>

            <h1 className="lg:text-6xl md:text-5xl text-4xl font-semibold font-serif md:w-3/4 w-full text-neutral-800">
                Students achieve outstanding results in annual examination
            </h1>

            <h4 className="lg:text-lg md:text-sm text-xs md:w-3/4 font-light text-neutral-800">
                {firstSentence}
            </h4>

            <ShareArticle />

            <Image
                alt=""
                src={test}
                width={600}
                className="w-full md:h-160 h-96 rounded-xl object-cover"
            />

            <p className="lg:text-lg md:text-sm text-xs font-light text-neutral-800">
                {data.content}
            </p>
        </div >
    )
}

export default page