const TextHeader = ({
    caption,
    title,
    position = "left"
}: { caption: string; title: string; position?: "left" | "right" | "center" }) => {
    return (
        <div className={`font-bricolage flex flex-col ${position == "right" ? "items-end" : `items-${position}`} text-${position} w-full`}>
            <h4 className="tracking-wider text-blue-800 md:text-base text-sm uppercase mb-2 font-medium">
                {caption}
            </h4>
            <div>
                <h2 className="font-medium xl:text-5xl md:text-4xl text-3xl tracking-tight">
                    {title}.
                </h2>
            </div>
        </div>
    )
}

export default TextHeader