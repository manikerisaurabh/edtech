import React from "react";

const CtaSection: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-orange-500 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Ready to Accelerate Your Career?
                </h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto">
                    Join thousands of students who have transformed their careers with our guidance
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="bg-white text-red-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
                        Book a Free Consultation
                    </button>

                    <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transform hover:scale-105 transition-all duration-300">
                        Explore Programs
                    </button>
                </div>

                <p className="mt-8 text-white/80">
                    Speak with our experts today and take the first step toward your dream career
                </p>
            </div>
        </section>
    );
};

export default CtaSection;