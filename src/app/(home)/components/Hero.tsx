import Image from "next/image"
import Link from "next/link"
import HeroImage from "../../../../public/hero-image.jpg"
import { ArrowRight, ArrowUpRight, GraduationCap, Languages, MapPin } from "lucide-react"
import { Onest } from "next/font/google"

const highlights = [
    { icon: Languages, label: "Multilingual learning" },
    { icon: GraduationCap, label: "Quality education" },
    { icon: MapPin, label: "Ghorahi, Dang" },
]

const heading = Onest({ subsets: ["latin"] })

const button =
    "group inline-flex h-12 items-center gap-2 rounded-md px-6 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"

export default function HeroSection() {
    return (
        <section className="relative isolate flex w-full flex-col items-center justify-center overflow-hidden border-t border-slate-100 bg-white text-white min-h-[90svh]">
            <div className="w-full px-4 py-14 lg:py-16 xl:w-340 xl:px-6">
                <div className="lg:max-w-140">
                    <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-200">
                        <span className="h-px w-3 bg-current" aria-hidden />
                        Ghorahi, Dang · Nepal
                    </p>

                    <h1 className={`${heading.className} mt-6 text-5xl leading-[1.1] tracking-wide font-extrabold sm:text-6xl xl:text-7xl`}>
                        Namuna
                        <span className="block text-blue-300">Multilingual</span>
                        Academy
                    </h1>

                    <p className="mt-7 max-w-140 lg:text-lg md:text-sm text-xs leading-relaxed text-white/90">
                        Empowering students through quality education and multilingual
                        excellence in Nepal, where curiosity, character and confidence
                        grow together.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4 w-full">
                        <Link href="/admissions" className={`${button} md:text-sm text-xs bg-blue-600 text-white hover:bg-blue-700`}>
                            Apply for Admissions
                            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                        <Link href="/academics" className={`${button} md:text-sm text-xs border border-[#1c3a6e]/30 bg-white text-[#1c3a6e] hover:border-blue-600 hover:text-blue-600`}>
                            Explore Academics
                            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <ul className="mt-12 flex sm:flex-row flex-col sm:flex-wrap gap-x-8 sm:gap-y-3 gap-y-4 border-t pt-6 md:text-sm text-xs border-white/25 text-white/90">
                        {highlights.map(({ icon: Icon, label }) => (
                            <li key={label} className="flex items-center gap-2">
                                <Icon className="size-4 text-blue-300" />
                                {label}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="absolute inset-0 -z-10">
                <Image
                    src={HeroImage}
                    alt="Faculty and staff of Namuna Multilingual Academy"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[center_45%] brightness-80"
                />
                <div
                    className="absolute inset-0 bg-[rgb(11_29_64/0.75)] lg:bg-transparent lg:bg-[linear-gradient(to_right,rgb(11_29_64/0.92)_0%,rgb(11_29_64/0.8)_40%,rgb(11_29_64/0.3)_65%,transparent_82%)]"
                    aria-hidden
                />
            </div>
        </section>
    )
}
