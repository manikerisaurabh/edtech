/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            keyframes: {
                bookFlipOpen: {
                    "0%": {
                        transform: "rotateY(-90deg) scale(0.8)",
                        opacity: "0",
                    },
                    "40%": {
                        transform: "rotateY(20deg) scale(1.05)",
                        opacity: "1",
                    },
                    "70%": { transform: "rotateY(-10deg) scale(1.1)" },
                    "100%": { transform: "rotateY(0deg) scale(1)" },
                },
                bookFlipClose: {
                    "0%": { transform: "rotateY(0deg) scale(1)", opacity: "1" },
                    "100%": {
                        transform: "rotateY(90deg) scale(0.8)",
                        opacity: "0",
                    },
                },
                glowPulse: {
                    "0%, 100%": { boxShadow: "0 0 25px rgba(255,255,255,0.3)" },
                    "50%": { boxShadow: "0 0 40px rgba(255,255,255,0.6)" },
                },
            },
            animation: {
                bookFlipOpen: "bookFlipOpen 1.3s ease-in-out forwards",
                bookFlipClose: "bookFlipClose 1s ease-in-out forwards",
                glowPulse: "glowPulse 2s infinite ease-in-out",
            },
        },
    },
    plugins: [],
};
