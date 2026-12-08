import { getNews, getNewsBySlug } from "@/app/services/news.service"
import { useQuery } from "@tanstack/react-query"

export const useNews = () => {
    return useQuery({
        queryKey: ["news"],
        queryFn: getNews
    })
}

export const useNewsBySlug = (slug: string) => {
    return useQuery({
        queryKey: ["newsBySlug", slug],
        queryFn: () => getNewsBySlug(slug)
    })
}