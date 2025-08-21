import React, { useState, useEffect } from "react";
import first from "../assets/first.png";
import second from "../assets/second.png";
import third from "../assets/third.png";
import fourth from "../assets/fourth.png";
import AnimatedCard from "./AnimatedCard";

const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const cards = [
    {
      title: "Study Abroad",
      bgColor: "bg-gradient-to-r from-red-500 to-red-600",
      icon: "🎓",
      image: first,
    },
    {
      title: "Career Launchpad",
      bgColor: "bg-gradient-to-r from-yellow-500 to-orange-500",
      icon: "🚀",
      image: second,
    },
    {
      title: "Professional Courses",
      bgColor: "bg-gradient-to-r from-blue-500 to-cyan-500",
      icon: "💼",
      image: third,
    },
    {
      title: "Healthcare Jobs Abroad",
      bgColor: "bg-gradient-to-r from-purple-500 to-pink-500",
      icon: "🏥",
      image: fourth,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [cards.length]);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-pink-100 via-orange-50 to-yellow-100 overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute top-20 left-10 w-20 h-20 bg-pink-200 rounded-full opacity-60 animate-float"
          style={{ animationDuration: "8s" }}
        ></div>
        <div
          className="absolute top-40 right-20 w-32 h-32 bg-orange-200 rounded-full opacity-40 animate-float"
          style={{ animationDuration: "10s", animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-40 left-1/4 w-16 h-16 bg-yellow-200 rounded-full opacity-50 animate-float"
          style={{ animationDuration: "7s", animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 right-10 w-24 h-24 bg-red-200 rounded-full opacity-30 animate-float"
          style={{ animationDuration: "9s", animationDelay: "3s" }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <span className="text-2xl">🚀</span>
              <span className="text-red-500 font-semibold">
                Exclusively Created Programs
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                India's{" "}
                <span className="text-red-500 relative">
                  #1
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
                </span>
              </h1>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Career Accelerator
              </h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
              We offer industry-leading & career-focused training, internship to
              enhance your skills, secure a meaningful career, and bring your
              study-abroad dream a reality.
            </p>

            <button className="group bg-red-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-red-600 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl">
              <span className="flex items-center space-x-2">
                <span>Start Your Journey</span>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </button>
          </div>

          <div className="relative flex flex-col w-full border border-gray-200 rounded-2xl 
  overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-black">
            {cards.map((card, i) => (
              <AnimatedCard
                key={i}
                {...card}
                isActive={i === activeIndex}
                onClick={() => setActiveIndex(i)}
                isFirst={i === 0}
                isLast={i === cards.length - 1}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
