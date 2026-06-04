const HeroImage: React.FC = () => {
    return (
        <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 w-full max-w-md shadow-2xl">

                <div className="bg-white rounded-2xl p-6">

                    <div className="flex gap-2 mb-5">
                        <div className="w-4 h-4 rounded-full bg-red-500"></div>
                        <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                        <div className="w-4 h-4 rounded-full bg-green-500"></div>
                    </div>

                    <div className="space-y-3">
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                        <div className="h-4 bg-blue-400 rounded w-2/3"></div>
                    </div>

                    <button className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg">
                        Launch Project
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroImage;