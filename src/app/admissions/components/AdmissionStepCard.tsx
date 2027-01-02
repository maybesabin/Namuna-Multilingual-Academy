import { LucideIcon } from "lucide-react";

interface AdmissionStepCardProps {
    step: number;
    title: string;
    description: string;
    icon: LucideIcon;
}

const AdmissionStepCard = ({
    step,
    title,
    description,
    icon: Icon,
}: AdmissionStepCardProps) => {
    return (
        <li className="group relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:px-7 lg:pb-0 lg:text-center">

            <span
                aria-hidden="true"
                className="absolute bottom-2 left-9 top-20 border-l-2 border-dashed border-blue-200 group-last:hidden lg:bottom-auto lg:left-[calc(50%+3.25rem)] lg:top-9 lg:w-[calc(100%-6.5rem)] lg:border-l-0 lg:border-t-2"
            />

            <div className="flex size-18 shrink-0 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 group-first:bg-blue-600 group-first:text-white group-first:ring-8 group-first:ring-blue-100">
                <Icon className="size-8" aria-hidden="true" />
            </div>

            <div className="lg:mt-6">
                <p className="text-sm font-medium text-blue-600">Step {step}</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
            </div>
        </li>
    );
};

export default AdmissionStepCard;