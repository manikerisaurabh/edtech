import React from "react";
import StatsCounter from "./StatsCounter";

const StatsSection: React.FC = () => {
    return (
        <section className="bg-white py-16 md:py-24 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-500 via-transparent to-orange-500"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.1),transparent_50%)]"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Our Impact in Numbers
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Join thousands of successful professionals who have transformed their careers with our programs
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    <div className="transform hover:scale-105 transition-transform duration-300 bg-gray-50 rounded-xl p-6 border border-gray-100 shadow-sm">
                        <StatsCounter number={20} label="Students Assisted" suffix="K+" delay={100} />
                    </div>

                    <div className="transform hover:scale-105 transition-transform duration-300 bg-gray-50 rounded-xl p-6 border border-gray-100 shadow-sm">
                        <StatsCounter number={30} label="Years of Experience" suffix="+" delay={300} />
                    </div>

                    <div className="transform hover:scale-105 transition-transform duration-300 bg-gray-50 rounded-xl p-6 border border-gray-100 shadow-sm">
                        <StatsCounter number={100} label="Industry Experts" suffix="+" delay={500} />
                    </div>

                    <div className="transform hover:scale-105 transition-transform duration-300 bg-gray-50 rounded-xl p-6 border border-gray-100 shadow-sm">
                        <StatsCounter number={500} label="University Partners" suffix="+" delay={700} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatsSection;