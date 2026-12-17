interface HeroProps {
  title: string;
  description: string;
  subtitle: string
}

const Hero = ({ title, subtitle, description }: HeroProps) => {
  return (
    <section className="relative min-h-105 flex items-center justify-center text-center overflow-hidden bg-linear-to-br from-[#1c3a6e] via-[#2c5aa8] to-[#3f74c9]">

      {/* dark gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-[#0a1937]/75"></div>

      {/* soft radial accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,255,255,0.08),transparent_40%),radial-gradient(circle_at_85%_80%,rgba(255,255,255,0.10),transparent_45%)]"></div>

      {/* content */}
      <div className="relative z-10 px-6 text-white">
        <h1 className="text-4xl font-['Georgia'] md:text-6xl tracking-tight">
          {title}.
        </h1>

        <h1 className="text-4xl font-['Georgia'] md:text-6xl tracking-tight italic text-blue-300">
          {subtitle}.
        </h1>

        <p className="lg:max-w-xl md:max-w-md max-w-sm mx-auto mt-4 lg:text-lg md:text-sm text-xs leading-relaxed text-[#e4ecfb font-geist">
          {description}
        </p>
      </div>

      {/* curved bottom edge */}
      <div
        className="absolute left-0 right-0 -bottom-px h-14 bg-white"
        style={{ clipPath: "ellipse(60% 100% at 50% 100%)" }}
      ></div>
    </section>
  );
};

export default Hero;
