const alumni = [
    {
        id: 1,
        name: "Ahmad Fauzi",
        year: "Alumni 2021",
        job: "Software Engineer",
        image: "/images/alumni1.jpg",
    },
    {
        id: 2,
        name: "Siti Aisyah",
        year: "Alumni 2020",
        job: "Guru Profesional",
        image: "/images/alumni2.jpg",
    },
    {
        id: 3,
        name: "Muhammad Rizki",
        year: "Alumni 2022",
        job: "Mahasiswa PTN",
        image: "/images/alumni3.jpg",
    },
];

export default function Alumni() {
    return (
        <section className="bg-gradient-to-b from-green-50 to-white py-20">
            <div className="container mx-auto px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                        Alumni Berprestasi
                    </span>

                    <h2 className="mt-4 text-4xl font-bold text-green-800">
                        Jejak Alumni Kami
                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-gray-600">
                        Alumni merupakan bukti nyata keberhasilan pendidikan yang kami
                        selenggarakan. Mereka telah berkontribusi di berbagai bidang
                        pendidikan, teknologi, bisnis, dan pelayanan masyarakat.
                    </p>
                </div>

                {/* Alumni Cards */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {alumni.map((item) => (
                        <div
                            key={item.id}
                            className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-green-800">
                                    {item.name}
                                </h3>

                                <p className="mt-2 text-sm text-green-600">
                                    {item.year}
                                </p>

                                <p className="mt-3 text-gray-600">
                                    {item.job}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Statistik Alumni */}
                <div className="mt-16 grid gap-6 md:grid-cols-4">
                    <div className="rounded-3xl bg-green-700 p-8 text-center text-white">
                        <h3 className="text-4xl font-bold">3000+</h3>
                        <p className="mt-2">Total Alumni</p>
                    </div>

                    <div className="rounded-3xl bg-green-700 p-8 text-center text-white">
                        <h3 className="text-4xl font-bold">85%</h3>
                        <p className="mt-2">Melanjutkan Kuliah</p>
                    </div>

                    <div className="rounded-3xl bg-green-700 p-8 text-center text-white">
                        <h3 className="text-4xl font-bold">70%</h3>
                        <p className="mt-2">Sudah Bekerja</p>
                    </div>

                    <div className="rounded-3xl bg-green-700 p-8 text-center text-white">
                        <h3 className="text-4xl font-bold">20+</h3>
                        <p className="mt-2">Angkatan Alumni</p>
                    </div>
                </div>

            </div>
        </section>
    );
}