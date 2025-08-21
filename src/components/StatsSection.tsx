import React from 'react';
import StatsCounter from './StatsCounter';

const StatsSection: React.FC = () => {
    return (
        <section className="bg-gray-900 py-16 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-500 via-transparent to-blue-500"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="transform hover:scale-105 transition-transform duration-300">
                        <StatsCounter
                            number={20}
                            label="Students Assisted"
                            suffix="K+"
                            delay={100}
                        />
                    </div>

                    <div className="transform hover:scale-105 transition-transform duration-300">
                        <StatsCounter
                            number={30}
                            label="Years of Combined Experience"
                            suffix="+"
                            delay={300}
                        />
                    </div>

                    <div className="transform hover:scale-105 transition-transform duration-300">
                        <StatsCounter
                            number={100}
                            label="Industry Experts"
                            suffix="+"
                            delay={500}
                        />
                    </div>

                    <div className="transform hover:scale-105 transition-transform duration-300">
                        <StatsCounter
                            number={500}
                            label="Universities"
                            suffix="+"
                            delay={700}
                        />
                    </div>
                </div>

                <div className="absolute top-4 right-4 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <div className="absolute bottom-4 left-4 w-3 h-3 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>
        </section>
    );
};

export default StatsSection;