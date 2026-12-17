import Container from "@/components/Container"
import Hero from "@/components/Hero"

const layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <Hero
                title="Academics"
                subtitle="Growing minds"
                description="Discover our engaging curriculum, dedicated teachers, and learning approach designed to help every student grow."
            />

            <Container className="items-start">
                {children}
            </Container>
        </>
    )
}

export default layout