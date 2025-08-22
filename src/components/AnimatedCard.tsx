import React from "react";

interface AnimatedCardProps {
    title: string;
    bgColor: string;
    icon: string;
    image: string;
    description?: string;
    isActive: boolean;
    onClick: () => void;
    isFirst: boolean;
    isLast: boolean;
    mousePosition: { x: number; y: number };
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({
    title,
    bgColor,
    icon,
    image,
    description,
    isActive,
    onClick,
    mousePosition,
}) => {
    const calculateTransform = () => {
        if (!isActive) return "";
        return `perspective(1000px) rotateY(${mousePosition.x * 5}deg) rotateX(${mousePosition.y * -5}deg)`;
    };

    return (
        <div
            className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${isActive
                ? "opacity-100 translate-y-0 z-10 scale-100"
                : "opacity-0 translate-y-4 pointer-events-none scale-95"
                }`}
            onClick={onClick}
            style={{ transform: calculateTransform() }}
        >
            <div className={`h-full flex flex-col ${bgColor} p-8 text-white rounded-2xl overflow-hidden relative`}>
                <div className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity duration-300"></div>

                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 bg-white rounded-full"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 -ml-12 -mb-12 bg-white rounded-full"></div>
                </div>

                <div className="flex items-center mb-6 relative z-10">
                    <span className="text-4xl mr-3 transform hover:scale-110 transition-transform duration-300">{icon}</span>
                    <h3 className="text-2xl font-bold">{title}</h3>
                </div>

                {description && (
                    <p className="mb-6 text-white/90 relative z-10">{description}</p>
                )}

                <div className="mt-auto flex-grow flex items-center justify-center relative z-10">
                    <img
                        src={image}
                        alt={title}
                        className="max-h-60 object-contain transform hover:scale-105 transition-transform duration-500"
                        style={{
                            filter: "drop-shadow(0 10px 8px rgba(0, 0, 0, 0.3))"
                        }}
                    />
                </div>

                <button className="mt-6 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-all duration-300 self-start relative z-10 transform hover:-translate-y-1">
                    Learn more
                    <svg className="w-4 h-4 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default AnimatedCard;