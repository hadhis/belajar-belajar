import HeroButtons from "./HeroButtons";


const HeroContent: React.FC = () => {
    return (
        <div>
            <p className="text-blue-200 mb-4 font-medium">
                React + Tailwind CSS
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Bangun Website
                <span className="block text-yellow-300">
                    Modern & Cepat
                </span>
            </h1>

            <p className="text-blue-100 text-lg mb-8 max-w-lg">
                Template modern menggunakan React TypeScript dan Tailwind CSS
                dengan struktur scalable dan clean code.
            </p>

            <HeroButtons />
        </div>
    );
};

export default HeroContent;