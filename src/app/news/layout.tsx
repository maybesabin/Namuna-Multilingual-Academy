import Container from "@/components/Container"
import Hero from "@/components/Hero"
import { ReactNode } from "react"

const NewsLayout = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <Hero
                title="What's new"
                subtitle="Stories unfold"
                description="Stay connected with the latest happenings, school announcements, upcoming events, and achievements from our school community."
            />

            <Container className="items-start lg:gap-12 gap-6">
                {children}
            </Container>
        </>
    )
}

export default NewsLayout