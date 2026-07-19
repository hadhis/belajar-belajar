import { BookOpen, Quote } from "lucide-react";
import { Link } from "react-router-dom";

interface QuoteSejarahProps {
    backgroundImage?: string;
}

export default function QuoteSejarah({
    backgroundImage = "/images/sejarah/quote-bg.jpg",
}: QuoteSejarahProps) {
    return (
        <section className="relative overflow-hidden py-24">
            {/* Background */}
            <div className="absolute inset-0 -z-20">
                <img
                    src={backgroundImage}
                    alt="YPP Al Ikhlas NW Bagik Payung"
                    className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-emerald-950/85" />
                <div className="absolute inset-0 bg-linear-to-r from-emerald-950 via-emerald-900/90 to-emerald-800/80" />
            </div>

            {/* Decorative Blur */}
            <div className="absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="absolute -right-24 bottom-10 -z-10 h-72 w-72 rounded-full bg-lime-300/20 blur-3xl" />

            <div className="mx-auto max-w-5xl px-6 text-center">
                {/* Icon */}
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                    <Quote className="h-10 w-10 text-amber-300" />
                </div>

                {/* Heading */}
                <h2 className="mt-8 text-3xl font-extrabold text-white md:text-5xl">
                    Sejarah adalah Warisan,
                    <span className="block text-emerald-300">
                        Pendidikan adalah Masa Depan
                    </span>
                </h2>

                {/* Quote */}
                <blockquote className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-emerald-50 md:text-xl">
                    "Perjalanan panjang Yayasan Pondok Pesantren Al Ikhlas
                    Nahdlatul Wathan Bagik Payung bukan sekadar catatan masa
                    lalu, tetapi menjadi fondasi dalam membangun generasi yang
                    berilmu, berakhlak mulia, dan siap mengabdi kepada agama,
                    bangsa, serta masyarakat."
                </blockquote>

                {/* Divider */}
                <div className="mx-auto my-10 h-px w-32 bg-gradient-to-r from-transparent via-amber-300 to-transparent" />

                {/* Signature */}
                <div>
                    <h3 className="text-xl font-bold text-white">
                        Yayasan Pondok Pesantren
                    </h3>

                    <p className="mt-1 text-lg font-semibold text-emerald-300">
                        Al Ikhlas Nahdlatul Wathan Bagik Payung
                    </p>
                </div>

                {/* CTA */}
                <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
                    <Link
                        to="/profil/visi-misi"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-emerald-400"
                    >
                        <BookOpen className="h-5 w-5" />
                        Lanjut ke Visi & Misi
                    </Link>

                    <Link
                        to="/"
                        className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
                    >
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>
        </section>
    );
}