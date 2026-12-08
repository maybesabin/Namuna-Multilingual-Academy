import api from "@/lib/axios";

export interface News {
    _id: string,
    title: string,
    content: string,
    category: string,
    image: string,
    createdAt: string,
    slug: string
}

export const getNews = async (): Promise<News[]> => {
    const { data } = await api.get("/news")
    return data;
}

export const getNewsBySlug = async (slug: string): Promise<News> => {
    const { data } = await api.get(`/news/${slug}`);
    console.log(data)
    return data;
}