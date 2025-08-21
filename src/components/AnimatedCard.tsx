
interface AnimatedCardProps {
    title: string;
    bgColor: string;
    icon: string;
    image: string;
    isActive?: boolean;
    onClick?: () => void;
    isFirst?: boolean;
    isLast?: boolean;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({
    title,
    bgColor,
    icon,
    image,
    isActive,
    onClick,
    isFirst,
    isLast,
}) => {
    return (
        <div
            onClick={onClick}
            className={`transition-all duration-700 ease-in-out cursor-pointer ${bgColor}
        ${isActive ? "h-[320px]" : "h-[70px]"}
        ${isFirst ? "rounded-t-2xl" : ""} ${isLast ? "rounded-b-2xl" : ""}
        overflow-hidden border-b border-white last:border-b-0 flex`}
        >
            <div className="flex-1 flex flex-col justify-start px-6 py-4">
                <div className="flex items-center space-x-4 h-[70px]">
                    <div className="text-3xl drop-shadow-lg">{icon}</div>
                    <h3 className="text-xl font-bold text-white tracking-wide">{title}</h3>
                </div>

                <div
                    className={`text-white transition-opacity duration-700 ease-in-out ${isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                        }`}
                >
                    <p className="mt-4 text-lg leading-relaxed pr-4">
                        This is the detailed content section for <b>{title}</b>. You can add
                        description, images, or CTA here.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-center w-1/3 p-2">
                <img
                    src={image}
                    alt={title}
                    className="h-[80%] max-h-[260px] object-contain drop-shadow-lg"
                />
            </div>
        </div>
    );
};

export default AnimatedCard;
