import React from 'react';

interface FloatingElementProps {
    children: React.ReactNode;
    duration?: string;
    delay?: string;
}

const FloatingElement: React.FC<FloatingElementProps> = ({
    children,
    duration = "6s",
    delay = "0s"
}) => {
    return (
        <div
            className="animate-float"
            style={{
                animationDuration: duration,
                animationDelay: delay
            }}
        >
            {children}
        </div>
    );
};

export default FloatingElement;