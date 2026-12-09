import Container from "@/components/Container"
import Hero from "@/components/Hero"
import { ReactNode } from "react"

const NewsLayout = ({ children }: { children: ReactNode }) => {
    return (
        <Container>
            {children}
        </Container>
    )
}

export default NewsLayout