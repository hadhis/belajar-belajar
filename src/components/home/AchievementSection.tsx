import {
    ArrowRight,
    PlayCircle,
    BookOpen,
} from "lucide-react";

interface HeroCTAProps {
    ppdbLink?: string;
    videoLink?: string;
}

export default function HeroCTA({
    ppdbLink = "/ppdb",
    videoLink = "/profil/video",
}: HeroCTAProps) {
    return (
        <div className="mt-10 flex flex-wrap items-center gap-4">
            {/* PPDB */}
            <a
                href={ppdbLink}
                className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-gradient-to-r
                    from-emerald-600
                    to-green-700
                    px-7
                    py-4
                    text-sm
                    font-extrabold
                    text-white
                    shadow-xl
                    shadow-emerald-900/20
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-2xl
                "
            >
                <BookOpen size={20} />

                <span>PPDB Online</span>

                <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                />
            </a>

            {/* Video Profil */}
            <a
                href={videoLink}
                className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    rounded-2xl
                    border
                    border-white/20
                    bg-white/10
                    px-7
                    py-4
                    text-sm
                    font-extrabold
                    text-white
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-white/20
                    hover:shadow-xl
                "
            >
                <div
                    className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-full
                        bg-white
                        text-emerald-700
                    "
                >
                    <PlayCircle size={20} />
                </div>

                <span>Video Profil</span>
            </a>
        </div>
    );
}