import Link from "next/link";

const ReadyToLearnContainer = () => {
    return (
        <section className="mx-auto w-full">
            <div className="flex flex-col gap-8 rounded-3xl bg-[#1c3a70] px-6 py-10 sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:px-16">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Admissions are open
                    </h2>
                    <p className="mt-3 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
                        Give your child a supportive multilingual environment to
                        learn and grow in.
                    </p>
                </div>

                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                    <Link
                        href="/admissions"
                        className="rounded-xl border border-white bg-white px-8 py-4 text-center font-semibold text-[#1c3a70] transition hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Apply now
                    </Link>
                    <Link
                        href="/contact"
                        className="rounded-xl border border-white/30 px-8 py-4 text-center font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                        Contact us
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ReadyToLearnContainer;