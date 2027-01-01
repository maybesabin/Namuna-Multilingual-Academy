import FeatureCard from "./FeatureCard";
import books from "../../../assets/books.webp"
import shield from "../../../assets/shield.webp"
import teacher from "../../../assets/teacher.webp"
import trophy from "../../../assets/trophy.webp"

const features = [
    {
        icon: books,
        title: "Quality Education",
        description: "We deliver a well-rounded curriculum that empowers students to excel.",
        card: "bg-linear-to-br from-blue-600 to-blue-800 text-white lg:col-span-2 lg:row-span-2 lg:p-10",
        heading: "text-2xl lg:text-4xl",
        body: "text-blue-100 lg:text-lg",
        art: "size-28 lg:size-60",
    },
    {
        icon: teacher,
        title: "Experienced Faculty",
        description: "Our passionate teachers inspire and guide students every step of the way.",
        card: "bg-[#1c3a6e] text-white lg:col-span-2",
        heading: "text-xl",
        body: "text-blue-100",
        art: "size-20 lg:size-24",
    },
    {
        icon: trophy,
        title: "Holistic Development",
        description: "We focus on academics, sports, arts, and character building.",
        card: "bg-amber-300 text-[#1c3a6e]",
        heading: "text-xl",
        body: "text-[#1c3a6e]/80",
        art: "size-20 lg:size-24",
    },
    {
        icon: shield,
        title: "Safe & Supportive",
        description: "A secure and inclusive environment where every child feels valued.",
        card: "bg-blue-100 text-[#1c3a6e]",
        heading: "text-xl",
        body: "text-[#1c3a6e]/80",
        art: "size-20 lg:size-24",
    },
]

const FeaturesSection = () => {
    return (
        <section className="w-full bg-white">
            <ul className="grid w-full gap-4 md:py-16 py-0 pb-8 sm:grid-cols-2 lg:grid-cols-4 xl:w-340 ">
                {features.map((feature) => (
                    <FeatureCard key={feature.title} {...feature} />
                ))}
            </ul>
        </section>
    );
};

export default FeaturesSection;