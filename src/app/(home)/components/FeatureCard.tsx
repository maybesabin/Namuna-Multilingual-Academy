import Image, { StaticImageData } from "next/image";

type FeatureCardProps = {
    icon: StaticImageData;
    title: string;
    description: string;
    card: string;
    heading: string;
    body: string;
    art: string;
};

const FeatureCard = ({ icon, title, description, card, heading, body, art }: FeatureCardProps) => {
    return (
        <li className={`flex min-h-60 flex-col justify-between gap-6 rounded-2xl p-7 ${card}`}>
            <Image src={icon} alt="" width={256} height={256} className={`self-end drop-shadow-xl ${art}`} />
            <div>
                <h3 className={`font-bold ${heading} font-bricolage`}>{title}</h3>
                <p className={`mt-2 max-w-md leading-relaxed ${body}`}>{description}</p>
            </div>
        </li>
    );
};

export default FeatureCard;