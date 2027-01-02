import Image from "next/image";
import { FlaskConical, Languages, Palette } from "lucide-react";
import students from "../../../../public/grade1-students.jpg";

const curriculum = [
    {
        title: "Languages",
        icon: Languages,
        subjects: ["English", "Nepali"],
    },
    {
        title: "Core subjects",
        icon: FlaskConical,
        subjects: ["Mathematics", "Science", "Social Studies"],
    },
    {
        title: "Skills and activities",
        icon: Palette,
        subjects: ["Computer Basics", "Creative Arts", "Physical Education"],
    },
];

const LearningContainer = () => {
    return (
        <section className="mx-auto w-full">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Learning that lasts
                    </h2>
                    <p className="mt-2 text-base text-slate-500 sm:text-lg">
                        A balanced mix of languages, academics and hands-on skills.
                    </p>

                    <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                        {curriculum.map(({ title, icon: Icon, subjects }) => (
                            <div key={title} className="flex gap-4 py-6 sm:gap-5">
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                    <Icon className="size-6" aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">
                                        {title}
                                    </h3>
                                    <ul className="mt-2 flex flex-wrap gap-2">
                                        {subjects.map((subject) => (
                                            <li
                                                key={subject}
                                                className="rounded-full bg-slate-100 px-4 py-1.5 text-sm text-slate-700"
                                            >
                                                {subject}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative aspect-4/3 overflow-hidden rounded-3xl lg:aspect-auto">
                    <Image
                        src={students}
                        alt="Students writing at their desks"
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        placeholder="blur"
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default LearningContainer;