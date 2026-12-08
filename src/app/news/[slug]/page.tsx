"use client"

import { useNewsBySlug } from "@/app/hooks/news";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

const page = () => {

    const { slug } = useParams<{ slug: string }>()
    const { data, isError, error, isLoading } = useNewsBySlug(slug);


    useEffect(() => {
        if (isError) {
            toast.error(error.message || "Failed to fetch news.");
        }
    }, [isError, error]);

    if (isLoading) return <p className="text-sm">Loading...</p>
    if (isError) return <p className="text-sm">Unable to load news.</p>
    if (!data) return <p className="text-sm">News not found.</p>

    return (
        <div>
            {data.title}
        </div>
    )
}

export default page