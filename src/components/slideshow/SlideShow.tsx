// SlideShow.tsx

import { useEffect, useState } from "react";

type Slide = {
    image: string;
    title: string;
    description: string;
};

type SlideShowProps = {
    slides: Slide[];
};

const SlideShow: React.FC<SlideShowProps> = ({
    slides,
}) => {
    // STATE
    const [current, setCurrent] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // NEXT
    const nextSlide = () => {
        setCurrent((prev) =>
            prev === slides.length - 1 ? 0 : prev + 1
        );
    };

    // PREV
    const prevSlide = () => {
        setCurrent((prev) =>
            prev === 0 ? slides.length - 1 : prev - 1
        );
    };

    return (
        <section className="relative w-full h-screen overflow-hidden">

            {/* IMAGE */}
            <img
                src={slides[current].image}
                alt={slides[current].title}
                className="w-full h-full object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">

                <div className="text-center text-white px-6 max-w-3xl">

                    <h1 className="text-5xl md:text-3xl font-semibold mb-6">
                        {slides[current].title}
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
                        {slides[current].description}
                    </p>

                </div>

            </div>

            {/* BUTTON PREV */}
            <button
                onClick={prevSlide}
                className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white w-14 h-14 rounded-full text-2xl backdrop-blur-md transition"
            >
                ❮
            </button>

            {/* BUTTON NEXT */}
            <button
                onClick={nextSlide}
                className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white w-14 h-14 rounded-full text-2xl backdrop-blur-md transition"
            >
                ❯
            </button>

            {/* INDICATOR */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">

                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-4 h-4 rounded-full transition ${current === index
                            ? "bg-white"
                            : "bg-white/40"
                            }`}
                    />
                ))}

            </div>

        </section>
    );
};

export default SlideShow;