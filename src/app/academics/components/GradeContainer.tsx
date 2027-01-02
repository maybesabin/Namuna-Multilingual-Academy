const BLUE = "#3b82f6";
const DARK = "#1e40af";
const LIGHT = "#bfdbfe";
const AMBER = "#fbbf24";

const line = {
    fill: "none",
    strokeWidth: 3,
    strokeLinecap: "round",
    strokeLinejoin: "round",
} as const;

const bear = (
    <>
        <g fill={BLUE}>
            <circle cx="16" cy="17" r="8" />
            <circle cx="48" cy="17" r="8" />
            <circle cx="32" cy="35" r="22" />
        </g>
        <g fill={LIGHT}>
            <circle cx="16" cy="17" r="4" />
            <circle cx="48" cy="17" r="4" />
            <ellipse cx="32" cy="43" rx="13" ry="11" />
        </g>
        <g fill={DARK}>
            <circle cx="23" cy="31" r="3" />
            <circle cx="41" cy="31" r="3" />
            <path d="M28 39h8l-4 4z" />
        </g>
        <path {...line} stroke={DARK} strokeWidth={2.5} d="M27 47q5 4 10 0" />
    </>
);

const blocks = (
    <>
        <rect x="6" y="34" width="25" height="25" rx="5" fill={BLUE} />
        <rect x="33" y="34" width="25" height="25" rx="5" fill={AMBER} />
        <rect x="19" y="8" width="25" height="25" rx="5" fill={DARK} />
        <path {...line} stroke="#fff" d="M27 27l4.5-13 4.5 13M29 23h5" />
        <circle cx="18.5" cy="46.5" r="6" fill="#fff" />
        <path d="M45.5 39l7 13h-14z" fill="#fff" />
    </>
);

const book = (
    <>
        <path d="M4 14q16-7 28 4v38q-12-9-28-4z" fill={BLUE} />
        <path d="M60 14q-16-7-28 4v38q12-9 28-4z" fill={DARK} />
        <path {...line} stroke={LIGHT} d="M10 22q9-2 16 3M10 31q9-2 16 3M10 40q9-2 16 3M38 25q7-5 16-3M38 34q7-5 16-3" />
        <path d="M44 10h8v22l-4-4-4 4z" fill={AMBER} />
    </>
);

const pencil = (
    <g transform="rotate(45 32 32)">
        <rect x="23" y="2" width="18" height="12" rx="6" fill="#fb7185" />
        <rect x="23" y="11" width="18" height="6" fill={LIGHT} />
        <rect x="23" y="17" width="18" height="30" fill={AMBER} />
        <rect x="29" y="17" width="6" height="30" fill="#f59e0b" />
        <path d="M23 47h18l-9 16z" fill="#fde7c2" />
        <path d="M28 56h8l-4 7z" fill={DARK} />
    </g>
);

const backpack = (
    <>
        <path {...line} stroke={DARK} strokeWidth={4} d="M24 14v-4a8 8 0 0 1 16 0v4" />
        <rect x="11" y="13" width="42" height="47" rx="16" fill={BLUE} />
        <rect x="18" y="35" width="28" height="20" rx="8" fill={DARK} />
        <path {...line} stroke={LIGHT} d="M18 43h28M20 24q12-7 24 0" />
        <rect x="29" y="41" width="6" height="9" rx="2" fill={AMBER} />
    </>
);

const cap = (
    <>
        <path d="M16 30v15q16 13 32 0V30L32 38z" fill={BLUE} />
        <path d="M32 10l30 14-30 14L2 24z" fill={DARK} />
        <path {...line} stroke={AMBER} d="M32 24l20 7v17" />
        <rect x="48" y="45" width="8" height="13" rx="3" fill={AMBER} />
    </>
);

const stages = [
    {
        title: "Early years",
        grades: [
            { title: "Nursery", subtitle: "Age 3+", icon: bear },
            { title: "LKG", subtitle: "Age 4+", icon: blocks },
            { title: "UKG", subtitle: "Age 5+", icon: book },
        ],
    },
    {
        title: "Primary",
        grades: [
            { title: "Grade 1", subtitle: "Building foundations", icon: pencil },
            { title: "Grade 2", subtitle: "Learning with confidence", icon: backpack },
            { title: "Grade 3", subtitle: "Growing and exploring", icon: cap },
        ],
    },
];

const GradesContainer = () => {
    return (
        <section className="mx-auto w-full">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Grades we offer
            </h2>
            <p className="mt-2 text-base text-slate-500 sm:text-lg">
                A steady path from first days at school to confident learners.
            </p>

            <div className="mt-9 grid gap-6 lg:grid-cols-2">
                {stages.map((stage) => (
                    <div
                        key={stage.title}
                        className="rounded-3xl border border-slate-200 bg-white px-3 pb-8 pt-6 text-center"
                    >
                        <h3 className="mb-7 font-semibold text-slate-900">{stage.title}</h3>

                        <ul className="grid grid-cols-3 divide-x divide-slate-100">
                            {stage.grades.map(({ title, subtitle, icon }) => (
                                <li key={title} className="min-w-0 px-1.5 sm:px-2.5">
                                    <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-[20px] bg-blue-50 sm:size-22 sm:rounded-[28px]">
                                        <svg viewBox="0 0 64 64" className="size-10 sm:size-13" aria-hidden="true">
                                            {icon}
                                        </svg>
                                    </div>
                                    <h4 className="text-base font-semibold text-slate-900 sm:text-xl">
                                        {title}
                                    </h4>
                                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                                        {subtitle}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default GradesContainer;