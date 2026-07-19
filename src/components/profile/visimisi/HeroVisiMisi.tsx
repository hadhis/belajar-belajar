import { ChevronRight } from "lucide-react";

interface HeroVisiMisiProps {
    image: string;
}

export default function HeroVisiMisi({
    image,
}: HeroVisiMisiProps) {
    return (
        <section className="pt-16 pb-14 bg-lineard-to-b from-white to-emerald-50">
            <div className="max-w-7xl mx-auto px-6">

                <div className="relative height:400px overflow-hidden border-radius:32px shadow-2xl">

                    {/* ================= IMAGE ================= */}

                    <div className="absolute inset-0">
                        <img
                            src={image}
                            alt="Gedung Yayasan"
                            className="w-full h-full object-cover object-center"
                        />
                    </div>

                    {/* ================= PANEL HIJAU ================= */}

                    <div className="absolute inset-y-0 left-0 w-[58%] z-20">

                        <svg
                            className="absolute inset-0 h-full w-full"
                            viewBox="0 0 700 560"
                            preserveAspectRatio="none"
                        >
                            {/* Panel hijau */}
                            <path
                                d="
                  M0 0
                  H470
                  C620 40 610 180 520 270
                  C430 360 420 470 520 560
                  H0
                  Z
                "
                                fill="#0B5D33"
                            />

                            {/* Garis emas */}
                            <path
                                d="
                  M470 0
                  C620 40 610 180 520 270
                  C430 360 420 470 520 560
                "
                                fill="none"
                                stroke="#D4AF37"
                                strokeWidth="4"
                            />
                        </svg>

                        {/* CONTENT */}

                        <div className="relative z-30 flex h-full flex-col justify-center px-14">

                            <div className="flex items-center gap-2 text-sm text-white/80">

                                Home

                                <ChevronRight size={15} />

                                Profil

                                <ChevronRight size={15} />

                                <span className="font-semibold text-white">
                                    Visi & Misi
                                </span>

                            </div>

                            <h1 className="mt-8 text-6xl font-extrabold text-white tracking-tight">
                                VISI & MISI
                            </h1>

                            <div className="mt-6 h-1 w-20 rounded-full bg-yellow-400"></div>

                            <p className="mt-8 max-w-md text-lg leading-9 text-green-50">
                                Menjadi lembaga pendidikan Islam yang unggul,
                                berkarakter, berwawasan global,
                                berlandaskan Al-Qur'an dan As-Sunnah.
                            </p>

                        </div>

                    </div>

                    {/* Overlay supaya foto menyatu */}

                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-black/10" />

                </div>

            </div>
        </section>
    );
}