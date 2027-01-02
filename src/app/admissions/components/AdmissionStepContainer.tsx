import AdmissionStepCard from "./AdmissionStepCard"
import {
    User,
    CircleCheckBig,
    SearchCheck,
    BadgeCheck,
} from "lucide-react";


const AdmissionStepContainer = () => {
    const steps = [
        {
            title: "Application",
            description:
                "Fill out the student's and guardian's personal details including the academic information of the student. ",
            icon: User,
        },
        {
            title: "Submit",
            description:
                "Check all the information provided, confirm its accuracy, and submit the admission application for review.",
            icon: CircleCheckBig,
        },
        {
            step: 3,
            title: "Review",
            description: "Our team reviews your application and information before processing.",
            icon: SearchCheck,
        },
        {
            step: 4,
            title: "Confirmation",
            description: "Receive your admission decision and enrollment details.",
            icon: BadgeCheck,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:gap-4">

            <div className="text-center">
                <h2 className="text-3xl font-semibold">How admission works</h2>
                <p className="mt-2 text-slate-500">Four steps from application to enrollment</p>
            </div>

            <ol className="mt-12 grid lg:grid-cols-4">
                {steps.map((s, i) => (
                    <AdmissionStepCard
                        key={s.title}
                        step={i + 1}
                        title={s.title}
                        description={s.description}
                        icon={s.icon}
                    />
                ))}
            </ol>
        </div>
    )
}

export default AdmissionStepContainer