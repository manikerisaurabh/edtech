// StatsCounter.tsx (enhanced)
import React, { useState, useEffect } from "react";

interface StatsCounterProps {
    number: number;
    label: string;
    suffix?: string;
    delay?: number;
}

const StatsCounter: React.FC<StatsCounterProps> = ({
    number,
    label,
    suffix = "+",
    delay = 0
}) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, delay);
        return () => clearTimeout(timer);
    }, [delay]);

    useEffect(() => {
        if (isVisible) {
            let start = 0;
            const end = number;
            const duration = 2000;
            const increment = end / (duration / 16);

            const counter = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(counter);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(counter);
        }
    }, [isVisible, number]);

    return (
        <div className="text-center transform hover:scale-105 transition-transform duration-200">
            <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">
                {count}
                {suffix}
            </div>
            <div className="text-gray-700 text-sm md:text-base font-medium">{label}</div>
        </div>
    );
};

export default StatsCounter;