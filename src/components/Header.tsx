
const Header = () => {
    return (
        <header className="w-full bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center">
                    <div className="text-2xl font-bold text-gray-900">
                        Launchzo
                        <span className="inline-block w-3 h-3 bg-red-500 rounded-full ml-1 animate-pulse"></span>
                    </div>
                </div>

                <nav className="hidden md:flex items-center space-x-8">
                    <a href="#" className="text-gray-700 hover:text-red-500 transition-colors">Home</a>
                    <a href="#" className="text-gray-700 hover:text-red-500 transition-colors">About</a>
                    <div className="relative group">
                        <button className="text-gray-700 hover:text-red-500 transition-colors flex items-center">
                            Study Destinations
                            <svg className="w-4 h-4 ml-1 transform group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                    </div>
                    <a href="#" className="text-gray-700 hover:text-red-500 transition-colors">Contact</a>
                </nav>

                <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg">
                    Sign Up
                </button>
            </div>
        </header>
    );
};

export default Header;