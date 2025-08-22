import React from "react";

const FeaturesSection: React.FC = () => {
    const features = [
        {
            icon: "🎯",
            title: "Personalized Guidance",
            description: "Tailored career paths designed specifically for your goals and aspirations"
        },
        {
            icon: "🌍",
            title: "Global Opportunities",
            description: "Access to international education and career opportunities across 50+ countries"
        },
        {
            icon: "📊",
            title: "Industry Insights",
            description: "Stay ahead with market intelligence and trends from industry leaders"
        },
        {
            icon: "🤝",
            title: "Mentorship Programs",
            description: "Learn from experienced professionals who've successfully navigated similar paths"
        },
        {
            icon: "💡",
            title: "Skill Development",
            description: "Comprehensive training programs to build in-demand skills for today's market"
        },
        {
            icon: "📝",
            title: "Application Support",
            description: "End-to-end assistance with applications, visas, and documentation"
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        How We Accelerate Your Career
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Our comprehensive approach ensures you have everything needed to succeed in your career journey
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 transform hover:-translate-y-1 transition-transform duration-300"
                        >
                            <div className="text-4xl mb-4">{feature.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;