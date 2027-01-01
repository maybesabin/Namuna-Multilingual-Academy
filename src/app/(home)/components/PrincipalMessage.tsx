import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import principal from "../../../../public/principal.jpg"

const PrincipalMessage = () => {
    return (
        <section className="grid items-center gap-14 max-md:gap-5 lg:grid-cols-2">
            {/* Left */}
            <div>
                <p className="md:text-sm text-xs font-semibold uppercase tracking-wider text-blue-600">
                    Message From The Principal
                </p>

                <h2 className="font-bricolage mt-3 max-md:mt-2 xl:text-5xl lg:text-4xl md:text-3xl text-2xl font-bold leading-tight text-slate-900">
                    Inspiring Every Student
                    <br />
                    To Reach Their Potential
                </h2>

                <p className="mt-8 max-md:mt-4 max-md:leading-relaxed xl:text-lg text-sm text-slate-600">
                    Welcome to our school, where every student is encouraged to dream
                    big, work hard, and become responsible global citizens.
                    <span className="max-md:hidden">
                        {" "}Our mission is to provide a safe, inclusive, and engaging
                        learning environment that nurtures curiosity, creativity, and
                        lifelong learning.
                    </span>
                </p>

                <p className="mt-6 xl:text-lg text-sm text-slate-600 max-md:hidden">
                    Together with our dedicated teachers and supportive parents, we are
                    committed to helping every child discover their strengths and build
                    a bright future.
                </p>

                <div className="mt-8 max-md:hidden">
                    <p className="font-semibold text-sm text-slate-900">
                        Mr. Bishnu Hamal
                    </p>

                    <p className="text-slate-500 text-sm">
                        Principal
                    </p>
                </div>

                <Link href="/about/principal-message" className="mt-6 group inline-flex h-12 items-center gap-2 rounded-md px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 bg-blue-600 text-white hover:bg-blue-700 text-sm max-md:w-full max-md:justify-center">
                    <span className="md:hidden">Read full message</span>
                    <span className="max-md:hidden">Learn More</span>
                    <ArrowRight className="size-4 md:hidden" />
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 max-md:hidden" />
                </Link>
            </div>

            {/* Right on desktop, first on phones */}
            <div className="relative max-md:order-first">
                <Image
                    loading="eager"
                    src={principal}
                    alt="Mr. Bishnu Hamal, Principal"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="md:h-110 xl:h-140 h-72 w-full rounded-2xl object-cover max-md:object-[center_65%]"
                />

                <div className="absolute left-3 top-3 rounded-lg bg-white px-3 py-1.5 shadow-sm md:hidden">
                    <p className="text-sm font-semibold text-slate-900">Mr. Bishnu Hamal</p>
                    <p className="text-xs text-slate-500">Principal</p>
                </div>
            </div>
        </section>
    );
};

export default PrincipalMessage;