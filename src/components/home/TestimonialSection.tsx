import { useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    Quote,
    Star,
} from "lucide-react";

interface TestimonialItem {
    id: number;
    name: string;
    role: string;
    unit: string;
    message: string;
    image: string;
    rating: number;
}

const testimonials: TestimonialItem[] = [
    {
        id: 1,
        name: "Ahmad Zaini",
        role: "Alumni",
        unit: "MA NW Bagik Payung",
        message:
            "Saya mendapatkan banyak pengalaman berharga selama belajar di lingkungan Yayasan Al Ikhlas NW. Tidak hanya ilmu akademik, tetapi juga pendidikan karakter, kedisiplinan, dan nilai-nilai keislaman yang sangat bermanfaat.",
        image: "/images/profile/testimoni-1.jpg",
        rating: 5,
    },
    {
        id: 2,
        name: "Siti Nurhayati",
        role: "Wali Murid",
        unit: "MI NW 01 Bagik Payung",
        message:
            "Kami merasa tenang mempercayakan pendidikan anak di yayasan ini. Guru-gurunya ramah, komunikatif, dan sangat memperhatikan perkembangan akademik maupun akhlak peserta didik.",
        image: "/images/profile/testimoni-2.jpg",
        rating: 5,
    },
    {
        id: 3,
        name: "Muhammad Fadli",
        role: "Alumni",
        unit: "SMK Al Ikhlas NW",
        message:
            "Pembelajaran di SMK membantu saya memahami keterampilan yang dibutuhkan di dunia kerja. Dukungan guru dan lingkungan sekolah membuat saya lebih percaya diri untuk melanjutkan pendidikan dan berkarier.",
        image: "/images/profile/testimoni-3.jpg",
        rating: 5,
    },
    {
        id: 4,
        name: "Hj. Mariani",
        role: "Tokoh Masyarakat",
        unit: "Bagik Payung",
        message:
            "Yayasan Al Ikhlas NW memiliki peran penting dalam pendidikan dan pembinaan masyarakat. Kehadirannya membawa manfaat besar bagi generasi muda dan lingkungan sekitar.",
        image: "/images/profile/testimoni-4.jpg",
        rating: 5,
    },
];

export default function TestimonialSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const activeTestimonial = testimonials[activeIndex];

    const showPrevious = () => {
        setActiveIndex((currentIndex) =>
            currentIndex === 0
                ? testimonials.length - 1
                : currentIndex - 1,
        );
    };

    const showNext = () => {
        setActiveIndex((currentIndex) =>
            currentIndex === testimonials.length - 1
                ? 0
                : currentIndex + 1,
        );
    };

    return (
        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl" />
                <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-100/60 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                        <Quote size={17} />
                        Testimoni
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Cerita dan Pengalaman
                        <span className="block text-emerald-700">
                            Keluarga Besar Al Ikhlas NW
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Pendapat alumni, wali murid, dan masyarakat tentang
                        pendidikan serta pelayanan Yayasan Pondok Pesantren
                        Al Ikhlas NW Bagik Payung.
                    </p>
                </div>

                <div className="mt-12 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    {/* Profil */}
                    <div className="relative mx-auto w-full max-w-md">
                        <div className="absolute -inset-4 rounded-[36px] bg-emerald-200/40 blur-2xl" />

                        <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-4 shadow-xl">
                            <div className="relative h-[420px] overflow-hidden rounded-[24px]">
                                <img
                                    src={activeTestimonial.image}
                                    alt={activeTestimonial.name}
                                    className="h-full w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/10 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                                    <p className="text-2xl font-bold">
                                        {activeTestimonial.name}
                                    </p>

                                    <p className="mt-2 text-sm font-semibold text-lime-300">
                                        {activeTestimonial.role}
                                    </p>

                                    <p className="mt-1 text-sm text-white/75">
                                        {activeTestimonial.unit}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Isi testimoni */}
                    <div className="rounded-[32px] border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                                <Quote size={28} />
                            </div>

                            <div className="flex items-center gap-1">
                                {Array.from({
                                    length: activeTestimonial.rating,
                                }).map((_, index) => (
                                    <Star
                                        key={index}
                                        size={19}
                                        fill="currentColor"
                                        className="text-amber-400"
                                    />
                                ))}
                            </div>
                        </div>

                        <blockquote className="mt-8 text-xl font-medium leading-9 text-slate-700 sm:text-2xl sm:leading-10">
                            “{activeTestimonial.message}”
                        </blockquote>

                        <div className="mt-8 border-t border-slate-100 pt-6">
                            <p className="font-bold text-slate-900">
                                {activeTestimonial.name}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                {activeTestimonial.role} ·{" "}
                                {activeTestimonial.unit}
                            </p>
                        </div>

                        {/* Navigasi */}
                        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-2">
                                {testimonials.map((testimonial, index) => (
                                    <button
                                        key={testimonial.id}
                                        type="button"
                                        onClick={() => setActiveIndex(index)}
                                        aria-label={`Tampilkan testimoni ${testimonial.name}`}
                                        className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === index
                                                ? "w-8 bg-emerald-700"
                                                : "w-2.5 bg-slate-300 hover:bg-emerald-300"
                                            }`}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={showPrevious}
                                    aria-label="Testimoni sebelumnya"
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700"
                                >
                                    <ArrowLeft size={19} />
                                </button>

                                <button
                                    type="button"
                                    onClick={showNext}
                                    aria-label="Testimoni berikutnya"
                                    className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-700 text-white transition hover:bg-emerald-800"
                                >
                                    <ArrowRight size={19} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Daftar avatar */}
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                    {testimonials.map((testimonial, index) => (
                        <button
                            key={testimonial.id}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Pilih testimoni ${testimonial.name}`}
                            className={`flex items-center gap-3 rounded-2xl border bg-white p-2 pr-4 text-left shadow-sm transition ${activeIndex === index
                                    ? "border-emerald-500 ring-4 ring-emerald-100"
                                    : "border-slate-200 hover:border-emerald-300"
                                }`}
                        >
                            <img
                                src={testimonial.image}
                                alt=""
                                className="h-12 w-12 rounded-xl object-cover"
                            />

                            <div>
                                <p className="text-sm font-bold text-slate-900">
                                    {testimonial.name}
                                </p>

                                <p className="text-xs text-slate-500">
                                    {testimonial.role}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}