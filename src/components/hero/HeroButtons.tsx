const HeroButtons: React.FC = () => {
    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
                Get Started
            </button>

            <button className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition">
                Learn More
            </button>
        </div>
    );
};

export default HeroButtons;