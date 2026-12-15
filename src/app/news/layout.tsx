import Container from "@/components/Container"
import Hero from "@/components/Hero"
import { ReactNode } from "react"

const NewsLayout = ({ children }: { children: ReactNode }) => {
    return (
        <Container className="items-start lg:gap-12 gap-6">
            {children}
        </Container>
    )
}

export default NewsLayout