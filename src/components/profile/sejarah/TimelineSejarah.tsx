
import {
    BookOpenCheck,
    Building2,
    GraduationCap,
    Landmark,
    Laptop,
    School,
} from "lucide-react";

import TimelineCard from "./TimelineCard";

const timelineData = [
    {
        year: "1998",
        title: "Awal Berdirinya Yayasan",
        description:
            "Yayasan Pondok Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung berawal dari kegiatan pengajian dan pembinaan masyarakat yang dilaksanakan secara sederhana. Semangat para pendiri dan dukungan masyarakat menjadi fondasi awal berdirinya yayasan.",
        image: "/images/sejarah/berdiri.jpg",
        imageAlt:
            "Dokumentasi awal berdirinya Yayasan Pondok Pesantren Al Ikhlas NW",
        icon: Landmark,
    },
    {
        year: "2002",
        title: "Pembangunan Gedung Pertama",
        description:
            "Berkat dukungan masyarakat, wali santri, tokoh agama, dan para dermawan, yayasan mulai membangun gedung pendidikan pertama sebagai pusat kegiatan belajar, pengajian, dan pembinaan generasi muda.",
        image: "/images/sejarah/pembangunan.jpg",
        imageAlt: "Dokumentasi pembangunan gedung pertama yayasan",
        icon: Building2,
    },
    {
        year: "2005",
        title: "Peresmian Unit Pendidikan",
        description:
            "Yayasan mulai mengembangkan pendidikan formal dengan meresmikan unit pendidikan yang bertujuan memberikan layanan pendidikan Islam berkualitas kepada masyarakat Bagik Payung dan wilayah sekitarnya.",
        image: "/images/sejarah/peresmian.jpg",
        imageAlt: "Dokumentasi peresmian unit pendidikan yayasan",
        icon: School,
    },
    {
        year: "2010",
        title: "Pengembangan Kurikulum dan Program Santri",
        description:
            "Pengembangan kurikulum dilakukan dengan memadukan pendidikan umum, pendidikan agama, pembinaan karakter, keterampilan, serta berbagai kegiatan santri untuk menghadapi kebutuhan dan perkembangan zaman.",
        image: "/images/sejarah/pengembangan.jpg",
        imageAlt: "Kegiatan pengembangan kurikulum dan program santri",
        icon: BookOpenCheck,
    },
    {
        year: "2020",
        title: "Penguatan Teknologi dan Sarana Pendidikan",
        description:
            "Yayasan mulai memperkuat pemanfaatan teknologi dalam pembelajaran, meningkatkan fasilitas pendidikan, serta mengembangkan kompetensi pendidik agar mampu memberikan layanan pendidikan yang lebih efektif dan modern.",
        image: "/images/sejarah/teknologi.jpg",
        imageAlt: "Penguatan teknologi dan fasilitas pendidikan yayasan",
        icon: Laptop,
    },
    {
        year: "Sekarang",
        title: "Terus Bertumbuh dan Mengabdi",
        description:
            "Yayasan terus berkembang dengan menaungi berbagai unit pendidikan mulai dari RA, MI, MTs, MA, SMK, hingga pondok pesantren. Seluruh unit berkomitmen membentuk generasi yang berilmu, berakhlak, mandiri, dan bermanfaat bagi masyarakat.",
        image: "/images/sejarah/sekarang.jpg",
        imageAlt: "Perkembangan Yayasan Al Ikhlas NW saat ini",
        icon: GraduationCap,
    },
];

export default function TimelineSejarah() {
    return (
        <section
            id="perjalanan-sejarah"
            className="relative overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28"
        >
            {/* Dekorasi latar belakang */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -left-32 top-40 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl" />

                <div className="absolute -right-32 bottom-40 h-80 w-80 rounded-full bg-lime-200/30 blur-3xl" />

                <div
                    className="absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle, #064e3b 1px, transparent 1px)",
                        backgroundSize: "30px 30px",
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                {/* Header section */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700 shadow-sm">
                        <Landmark className="h-4 w-4" />
                        Jejak Perjalanan Yayasan
                    </span>

                    <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Perjalanan dari Masa ke
                        <span className="block bg-linear-to-r from-emerald-700 via-emerald-600 to-lime-500 bg-clip-text text-transparent">
                            Masa
                        </span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
                        Setiap tahap perjalanan menjadi bagian penting dalam
                        perkembangan Yayasan Pondok Pesantren Al Ikhlas
                        Nahdlatul Wathan Bagik Payung dalam memberikan pelayanan
                        pendidikan dan pengabdian kepada masyarakat.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative mt-16 sm:mt-20">
                    {/* Garis utama desktop */}
                    <div
                        aria-hidden="true"
                        className="absolute bottom-8 left-1/2 top-8 hidden w-1 -translate-x-1/2 rounded-full bg-linear-to-b from-emerald-200 via-emerald-500 to-lime-300 md:block"
                    />

                    {/* Garis utama mobile */}
                    <div
                        aria-hidden="true"
                        className="absolute bottom-8 left-[21px] top-8 w-0.5 bg-linear-to-b from-emerald-200 via-emerald-500 to-lime-300 md:hidden"
                    />

                    <div className="space-y-12 md:space-y-16 lg:space-y-20">
                        {timelineData.map((item, index) => (
                            <div
                                key={`${item.year}-${item.title}`}
                                className="relative pl-14 md:pl-0"
                            >
                                <TimelineCard
                                    index={index}
                                    year={item.year}
                                    title={item.title}
                                    description={item.description}
                                    image={item.image}
                                    imageAlt={item.imageAlt}
                                    icon={item.icon}
                                    position={
                                        index % 2 === 0 ? "left" : "right"
                                    }
                                />
                            </div>
                        ))}
                    </div>

                    {/* Titik akhir timeline */}
                    <div className="relative mt-12 flex items-center md:mt-16">
                        <div className="ml-[7px] flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-50 bg-emerald-600 shadow-lg md:absolute md:left-1/2 md:ml-0 md:-translate-x-1/2">
                            <div className="h-2.5 w-2.5 rounded-full bg-white" />
                        </div>

                        <div className="ml-6 rounded-2xl border border-emerald-200 bg-white px-5 py-4 shadow-sm md:mx-auto md:mt-14 md:text-center">
                            <p className="text-sm font-bold text-emerald-700">
                                Perjalanan masih terus berlanjut
                            </p>

                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                Bersama masyarakat, yayasan terus bertumbuh,
                                berinovasi, dan memberikan manfaat.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}