import Container from "@/components/Container"
import Hero from "@/components/Hero"
import { ReactNode } from "react"

const GalleryLayout = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <Hero
                title="Little moments"
                subtitle="Bright futures"
                description="From curious classroom discoveries to the joy of growing together, these are the moments that make our school."
            />

            <Container>
                {children}
            </Container>
        </>
    )
}

export default GalleryLayout