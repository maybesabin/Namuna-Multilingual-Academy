"use client"

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NewsCard from "./NewsCard";
import { useNews } from "@/app/hooks/news";
import LoadingState from "@/app/news/components/LoadingState";
import ErrorState from "@/components/ErrorState";

const NewsContainer = () => {

    const { data, isLoading, isError } = useNews();

    return (
        <section className="w-full">

            {/* Header */}
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="md:text-sm text-xs font-semibold uppercase tracking-wider text-blue-600">
                        News & Events
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
                        Latest Updates
                    </h2>
                </div>

                <Link
                    href="/news"
                    className="inline-flex w-fit items-center gap-2 font-medium text-blue-700 transition-all hover:gap-3 md:text-sm text-xs"
                >
                    View All News
                    <ArrowRight size={18} />
                </Link>
            </div>

            {isLoading ? (
                <LoadingState />
            ) : isError ? (
                <ErrorState
                    title="Failed to load latest updates & news."
                    message="We couldn't retrieve this data. Please try again later."
                />
            ) : !data?.length ? (
                <ErrorState
                    title="No news found."
                    message="There are currently no news or updates available."
                />
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {data.map((item) => (
                        <NewsCard key={item._id} {...item} />
                    ))}
                </div>
            )}
        </section >
    );
};

export default NewsContainer;