import { useState } from "react";

const images = [
    {
        id: 1,
        src: "src/assets/images/siswa1.jpeg",
        title: "Wisuda Santri",
    },
    {
        id: 2,
        src: "src/assets/images/belajar.jpg",
        title: "Kegiatan Belajar",
    },
    {
        id: 3,
        src: "src/assets/images/coba.webp",
        title: "Tahfidz Al-Qur'an",
    },
    {
        id: 4,
        src: "src/assets/images/pkl.jpeg",
        title: "Lomba Akademik",
    },
    {
        id: 5,
        src: "src/assets/images/praktik.jpeg",
        title: "Praktik Komputer",
    },
    {
        id: 6,
        src: "src/assets/images/walisantri.jpeg",
        title: "Kegiatan Pesantren",
    },
];

export default function Gallery() {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <section className="bg-gradient-to-b from-white to-green-50 py-20">
            <div className="container mx-auto px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                        Dokumentasi Kegiatan
                    </span>

                    <h2 className="mt-4 text-4xl font-bold text-green-800">
                        Galeri Yayasan
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                        Dokumentasi berbagai kegiatan pendidikan, keagamaan,
                        dan pengembangan karakter peserta didik.
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {images.map((image) => (
                        <div
                            key={image.id}
                            onClick={() => setSelected(image.src)}
                            className="group cursor-pointer overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={image.src}
                                    alt={image.title}
                                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-5">
                                <h3 className="font-semibold text-green-800">
                                    {image.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal Preview */}
                {selected && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                        onClick={() => setSelected(null)}
                    >
                        <img
                            src={selected}
                            alt="Preview"
                            className="max-h-[90vh] max-w-full rounded-3xl"
                        />
                    </div>
                )}
            </div>
        </section>
    );
}