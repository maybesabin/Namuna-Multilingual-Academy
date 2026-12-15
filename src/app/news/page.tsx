"use client"

import { useNews } from '@/app/hooks/news'
import LoadingState from '@/app/news/components/LoadingState'
import ErrorState from '@/components/ErrorState'
import TextHeader from '@/components/TextHeader'
import formatDate from '@/lib/formatDate'
import { ArrowRight, Calendar, Dot } from 'lucide-react'
import test from "../../../public/about-image.jpg"
import Image from 'next/image'
import Link from 'next/link'
import NewsCard from '@/app/news/components/NewsCard'

const page = () => {
    const { data, isError, isLoading } = useNews();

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

    const truncateText = (text: string, limit = 150) => {
        return text.length > limit ? text.slice(0, limit) + "..." : text;
    }

    return (
        <>
            <TextHeader
                title="News & Updates"
                caption="Our Journal"
            />

            {/* Latest News */}
            <div className='border overflow-hidden rounded-3xl w-full xl:h-80 flex xl:flex-row flex-col xl:items-center items-start xl:gap-8 gap-4'>
                <Image
                    src={data[0].image}
                    alt=''
                    width={600}
                    height={600}
                    className='rounded-l-3xl xl:rounded-b-3xl rounded-b-none xl:h-full h-80 object-cover hover:scale-105 transition-all duration-400 xl:w-1/2 w-full'
                />

                <div className='xl:w-1/2 w-full flex flex-col items-start gap-6 xl:p-0 p-4'>
                    <div className="flex items-center">
                        <div className="bg-blue-100 md:px-3 px-2 md:py-1.5 py-1 text-xs rounded-full text-blue-900 uppercase">
                            {data[0].category}
                        </div>
                        <Dot color="gray" />
                        <div className="flex items-center md:gap-2 gap-1">
                            <Calendar className="md:size-3.5 size-2.5" />
                            <p className="text-xs">{formatDate(data[0].createdAt)}</p>
                        </div>
                    </div>

                    <Link
                        href={`/news/${data[0].slug}`}
                        className='font-serif font-bold xl:text-4xl md:text-3xl text-2xl w-3/4 cursor-pointer hover:text-blue-700 transition-all'
                    >
                        {data[0].title}
                    </Link>

                    <p className='text-neutral-800 md:text-sm text-xs'>
                        {truncateText(data[0].content)}
                    </p>

                    <Link
                        href={`/news/${data[0].slug}`}
                        className='flex items-center gap-1 md:text-sm text-xs group cursor-pointer text-blue-800 group-hover:text-blue-900'
                    >
                        <span className='group-hover:-translate-y-0.5 transition-all'>Read the full story</span>
                        <ArrowRight className='md:size-3.5 size-2.5 group-hover:-translate-y-0.5 transition-all' />
                    </Link>
                </div>
            </div >

            {/* Other News */}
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
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {data.slice(1).map((item) => (
                        <NewsCard key={item._id} {...item} />
                    ))}
                </div>
            )}
        </>
    )
}

export default page