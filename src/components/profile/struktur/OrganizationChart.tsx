import {
    Building2,
    Users,
    Star,
    ShieldCheck,
    GraduationCap,
    Landmark,
    HeartHandshake,
    HandCoins,
    Megaphone,
    UserRound,
    Crown,
    Sparkles,
    BadgeCheck,
    ChevronRight,
} from "lucide-react";

import OrganizationSVG from "./OrganizationSVG";
import { chairman, management, departments, board } from "./HeroStrukture";

/**
 * OrganizationChart.tsx
 * ---------------------------------------------------------------------
 * File utama untuk halaman Struktur Organisasi Yayasan.
 *
 * Catatan penting:
 * 1. Semua card memakai position absolute berdasarkan sistem koordinat.
 * 2. Ukuran canvas chart adalah 1400 x 1500.
 * 3. Titik tengah canvas adalah 700.
 * 4. OrganizationSVG.tsx harus memakai ukuran dan koordinat yang sama.
 * 5. Jangan membungkus card absolute dengan wrapper absolute lagi.
 * ---------------------------------------------------------------------
 */

/* =========================================================
   Layout Constants
========================================================= */

const VIEW_WIDTH = 1400;
const VIEW_HEIGHT = 1500;

const CENTER_X = VIEW_WIDTH / 2;

const PERSON_CARD_WIDTH = 340;
const PERSON_CARD_HEIGHT = 136;

const DEPARTMENT_CARD_WIDTH = 230;
const DEPARTMENT_CARD_HEIGHT = 300;

const BOARD_CARD_WIDTH = 880;
const BOARD_CARD_HEIGHT = 118;

const POS = {
    chairman: {
        x: CENTER_X - PERSON_CARD_WIDTH / 2,
        y: 25,
    },

    vice: {
        x: 150,
        y: 430,
    },

    secretary: {
        x: CENTER_X - PERSON_CARD_WIDTH / 2,
        y: 430,
    },

    treasurer: {
        x: VIEW_WIDTH - 150 - PERSON_CARD_WIDTH,
        y: 430,
    },

    departments: {
        y: 800,
        items: [
            { x: 40 },
            { x: 320 },
            { x: 585 },
            { x: 850 },
            { x: 1130 },
        ],
    },

    board: {
        x: CENTER_X - BOARD_CARD_WIDTH / 2,
        y: 1320,
    },
};

const heroStats = [
    {
        id: 1,
        label: "Amanah",
        description: "Mengutamakan tanggung jawab",
        icon: ShieldCheck,
    },
    {
        id: 2,
        label: "Profesional",
        description: "Bekerja rapi dan terarah",
        icon: BadgeCheck,
    },
    {
        id: 3,
        label: "Kolaboratif",
        description: "Bersinergi membangun lembaga",
        icon: Users,
    },
];

type PersonCardTone =
    | "green"
    | "blue"
    | "amber"
    | "violet";

type DepartmentTone =
    | "education"
    | "facility"
    | "dakwah"
    | "business"
    | "public";

interface PersonCardProps {
    title: string;
    name: string;
    position: string;
    period?: string;
    tone: PersonCardTone;
    icon: React.ElementType;
    style: React.CSSProperties;
}

interface DepartmentCardProps {
    title: string;
    name: string;
    description?: string;
    period?: string;
    points?: string[];
    tone: DepartmentTone;
    icon: React.ElementType;
    style: React.CSSProperties;
}

interface BoardCardProps {
    style: React.CSSProperties;
}

const personToneClass: Record<PersonCardTone, {
    header: string;
    badge: string;
    badgeText: string;
    border: string;
    iconBg: string;
}> = {
    green: {
        header: "from-emerald-800 via-emerald-700 to-green-600",
        badge: "bg-emerald-50",
        badgeText: "text-emerald-700",
        border: "border-emerald-100",
        iconBg: "bg-white/20",
    },
    blue: {
        header: "from-sky-700 via-sky-600 to-blue-600",
        badge: "bg-sky-50",
        badgeText: "text-sky-700",
        border: "border-sky-100",
        iconBg: "bg-white/20",
    },
    amber: {
        header: "from-amber-600 via-orange-500 to-yellow-500",
        badge: "bg-amber-50",
        badgeText: "text-amber-700",
        border: "border-amber-100",
        iconBg: "bg-white/20",
    },
    violet: {
        header: "from-violet-700 via-fuchsia-600 to-pink-600",
        badge: "bg-violet-50",
        badgeText: "text-violet-700",
        border: "border-violet-100",
        iconBg: "bg-white/20",
    },
};

const departmentToneClass: Record<DepartmentTone, {
    iconWrap: string;
    title: string;
    badge: string;
    border: string;
}> = {
    education: {
        iconWrap: "from-emerald-800 to-green-600",
        title: "text-emerald-800",
        badge: "bg-emerald-50 text-emerald-700",
        border: "border-emerald-100",
    },
    facility: {
        iconWrap: "from-green-800 to-emerald-600",
        title: "text-green-800",
        badge: "bg-green-50 text-green-700",
        border: "border-green-100",
    },
    dakwah: {
        iconWrap: "from-teal-800 to-emerald-600",
        title: "text-teal-800",
        badge: "bg-teal-50 text-teal-700",
        border: "border-teal-100",
    },
    business: {
        iconWrap: "from-lime-700 to-emerald-600",
        title: "text-lime-800",
        badge: "bg-lime-50 text-lime-700",
        border: "border-lime-100",
    },
    public: {
        iconWrap: "from-emerald-700 to-green-700",
        title: "text-emerald-800",
        badge: "bg-emerald-50 text-emerald-700",
        border: "border-emerald-100",
    },
};

const departmentIcons = [
    GraduationCap,
    Landmark,
    Users,
    HeartHandshake,
    Megaphone,
];

const departmentTones: DepartmentTone[] = [
    "education",
    "facility",
    "dakwah",
    "business",
    "public",
];

/* =========================================================
   Small Decorative Components
========================================================= */

function TopCornerLeft() {
    return (
        <div className="pointer-events-none absolute left-0 top-0 hidden h-64 w-64 overflow-hidden lg:block">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-emerald-950 via-green-800 to-emerald-600 shadow-2xl" />
            <div className="absolute -left-12 -top-12 h-60 w-60 rounded-full border-[10px] border-yellow-500/80" />
            <div className="absolute left-8 top-6 h-40 w-40 rounded-full border border-white/20" />
        </div>
    );
}

function TopCornerRight() {
    return (
        <div className="pointer-events-none absolute right-0 top-0 hidden h-64 w-64 overflow-hidden lg:block">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-bl from-emerald-950 via-green-800 to-emerald-600 shadow-2xl" />
            <div className="absolute -right-12 -top-12 h-60 w-60 rounded-full border-[10px] border-yellow-500/80" />
            <div className="absolute right-8 top-6 h-40 w-40 rounded-full border border-white/20" />
        </div>
    );
}

function BottomWave() {
    return (
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 overflow-hidden">
            <div className="absolute -bottom-20 left-1/2 h-48 w-[1600px] -translate-x-1/2 rounded-[100%] bg-gradient-to-r from-emerald-950 via-green-800 to-emerald-950" />
            <div className="absolute bottom-20 left-1/2 h-24 w-[1550px] -translate-x-1/2 rounded-[100%] border-t-4 border-yellow-500/80" />
        </div>
    );
}

function IslamicPattern() {
    return (
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
            <div
                className="h-full w-full"
                style={{
                    backgroundImage: `
                        radial-gradient(circle at 1px 1px, #047857 1px, transparent 0),
                        linear-gradient(45deg, transparent 45%, #047857 46%, #047857 54%, transparent 55%),
                        linear-gradient(-45deg, transparent 45%, #047857 46%, #047857 54%, transparent 55%)
                    `,
                    backgroundSize: "36px 36px, 72px 72px, 72px 72px",
                }}
            />
        </div>
    );
}

function MosqueSilhouette() {
    return (
        <div className="pointer-events-none absolute bottom-24 right-0 hidden h-[520px] w-[620px] opacity-[0.05] lg:block">
            <div className="absolute bottom-0 right-0 h-64 w-[520px] rounded-t-[260px] bg-emerald-900" />
            <div className="absolute bottom-52 right-40 h-44 w-44 rounded-t-full bg-emerald-900" />
            <div className="absolute bottom-[390px] right-[250px] h-20 w-3 rounded-full bg-emerald-900" />
            <div className="absolute bottom-[455px] right-[244px] h-8 w-8 rounded-full bg-emerald-900" />
            <div className="absolute bottom-24 right-[470px] h-80 w-20 rounded-t-full bg-emerald-900" />
            <div className="absolute bottom-24 right-[90px] h-80 w-20 rounded-t-full bg-emerald-900" />
            <div className="absolute bottom-[370px] right-[492px] h-24 w-2 rounded-full bg-emerald-900" />
            <div className="absolute bottom-[370px] right-[112px] h-24 w-2 rounded-full bg-emerald-900" />
        </div>
    );
}

function SectionDivider() {
    return (
        <div className="mx-auto mt-7 flex w-full max-w-md items-center justify-center gap-4">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-700/40 to-emerald-700/40" />
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-700/20 bg-white shadow-sm">
                <Sparkles size={18} className="text-emerald-700" />
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent via-emerald-700/40 to-emerald-700/40" />
        </div>
    );
}

/* =========================================================
   Hero Section
========================================================= */

function HeroSection() {
    return (
        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-16 text-center lg:pt-28">
            <div className="mx-auto max-w-5xl">
                <div className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-emerald-800 to-green-600 px-7 py-3 text-white shadow-lg shadow-emerald-900/20">
                    <Users size={22} />
                    <span className="text-base font-extrabold tracking-wide">
                        STRUKTUR
                    </span>
                </div>

                <h1 className="mt-7 font-serif text-5xl font-black uppercase tracking-[0.12em] text-emerald-950 drop-shadow-sm md:text-7xl lg:text-8xl">
                    Pengurus Yayasan
                </h1>

                <SectionDivider />

                <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-700 md:text-lg">
                    Struktur organisasi Yayasan Pendidikan Pondok Pesantren Al Ikhlas NW
                    yang bekerja dengan amanah, profesional, dan penuh tanggung jawab.
                </p>

                <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
                    {heroStats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.id}
                                className="group rounded-2xl border border-emerald-100 bg-white/85 p-5 text-left shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                                        <Icon size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-slate-900">
                                            {item.label}
                                        </h3>

                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

/* =========================================================
   Card Components
========================================================= */

function PersonCard({
    title,
    name,
    position,
    period,
    tone,
    icon: Icon,
    style,
}: PersonCardProps) {
    const toneClass = personToneClass[tone];

    return (
        <div
            className="absolute"
            style={{
                width: PERSON_CARD_WIDTH,
                minHeight: PERSON_CARD_HEIGHT,
                ...style,
            }}
        >
            <div
                className={`group overflow-hidden rounded-3xl border ${toneClass.border} bg-white shadow-xl shadow-slate-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
            >
                <div className={`bg-gradient-to-r ${toneClass.header} px-6 py-5 text-center`}>
                    <div
                        className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${toneClass.iconBg} backdrop-blur`}
                    >
                        <Icon size={31} className="text-white" />
                    </div>

                    <h3 className="mt-4 text-lg font-extrabold text-white">
                        {title}
                    </h3>
                </div>

                <div className="px-6 py-6 text-center">
                    <h4 className="text-xl font-black uppercase tracking-wide text-slate-900">
                        {name}
                    </h4>

                    <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
                        {position}
                    </p>

                    {period && (
                        <div
                            className={`mt-5 inline-flex items-center rounded-full ${toneClass.badge} px-4 py-2 text-xs font-extrabold ${toneClass.badgeText}`}
                        >
                            Periode
                            <span className="ml-2">
                                {period}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function DepartmentCard({
    title,
    name,
    description,
    period,
    points,
    tone,
    icon: Icon,
    style,
}: DepartmentCardProps) {
    const toneClass = departmentToneClass[tone];

    return (
        <div
            className="absolute"
            style={{
                width: DEPARTMENT_CARD_WIDTH,
                minHeight: DEPARTMENT_CARD_HEIGHT,
                ...style,
            }}
        >
            <div
                className={`group h-full rounded-3xl border ${toneClass.border} bg-white p-5 text-center shadow-xl shadow-slate-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
            >
                <div
                    className={`mx-auto -mt-12 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${toneClass.iconWrap} text-white shadow-xl ring-8 ring-white`}
                >
                    <Icon size={34} />
                </div>

                <h3 className={`mt-6 min-h-[52px] text-lg font-black uppercase leading-6 ${toneClass.title}`}>
                    {title}
                </h3>

                <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-yellow-400" />

                <h4 className="mt-4 text-sm font-extrabold uppercase leading-6 text-slate-900">
                    {name}
                </h4>

                {description && (
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                        {description}
                    </p>
                )}

                {points && points.length > 0 && (
                    <ul className="mt-5 space-y-2 text-left">
                        {points.map((point) => (
                            <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {period && (
                    <div className={`mt-5 inline-flex rounded-full px-4 py-2 text-xs font-extrabold ${toneClass.badge}`}>
                        {period}
                    </div>
                )}
            </div>
        </div>
    );
}

function BoardCard({ style }: BoardCardProps) {
    return (
        <div
            className="absolute"
            style={{
                width: BOARD_CARD_WIDTH,
                minHeight: BOARD_CARD_HEIGHT,
                ...style,
            }}
        >
            <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-xl shadow-slate-900/10">
                <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
                    <div className="flex items-center justify-center gap-4 bg-gradient-to-r from-emerald-900 to-green-700 px-7 py-6 text-white">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20">
                            <Crown size={30} />
                        </div>

                        <div className="text-left">
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-100">
                                Majelis
                            </p>
                            <h3 className="text-xl font-black uppercase">
                                Dewan Pembina
                            </h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
                        {board.map((item) => (
                            <div
                                key={item.id}
                                className="flex min-h-[118px] flex-col items-center justify-center px-5 py-5 text-center"
                            >
                                <h4 className="text-sm font-black uppercase leading-6 text-slate-900">
                                    {item.name}
                                </h4>

                                <p className="mt-1 text-xs font-semibold text-slate-500">
                                    {item.position}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

/* =========================================================
   Data Normalizer
========================================================= */

function getDepartmentPoints(index: number): string[] {
    const defaultPoints = [
        [
            "Pengembangan kurikulum",
            "Mutu pendidikan",
            "Tenaga pendidik",
        ],
        [
            "Perencanaan pembangunan",
            "Pemeliharaan fasilitas",
            "Inventaris dan aset",
        ],
        [
            "Pembinaan santri",
            "Kegiatan keagamaan",
            "Hubungan masyarakat",
        ],
        [
            "Unit usaha yayasan",
            "Keuangan unit usaha",
            "Pengembangan ekonomi",
        ],
        [
            "Publikasi informasi",
            "Kerja sama kemitraan",
            "Komunikasi internal",
        ],
    ];

    return defaultPoints[index] ?? [];
}

function getDepartmentTitle(index: number, fallback: string): string {
    const titles = [
        "Bidang Pendidikan",
        "Bidang Sarana & Prasarana",
        "Bidang Dakwah & Keagamaan",
        "Bidang Usaha & Ekonomi",
        "Bidang Humas & Kemitraan",
    ];

    return fallback || titles[index] || "Bidang";
}

/* =========================================================
   Main Component
========================================================= */

export default function OrganizationChart() {
    return (
        <section className="relative overflow-hidden bg-[#f8faf9]">
            <IslamicPattern />
            <MosqueSilhouette />
            <TopCornerLeft />
            <TopCornerRight />
            <BottomWave />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.98),rgba(248,250,249,0.9)_45%,rgba(240,253,244,0.9))]" />

            <HeroSection />

            <div className="relative z-10 mx-auto max-w-[1520px] px-4 pb-44">
                <div className="overflow-x-auto overflow-y-hidden rounded-[2rem]">
                    <div
                        className="relative mx-auto"
                        style={{
                            width: VIEW_WIDTH,
                            minHeight: VIEW_HEIGHT,
                        }}
                    >
                        <OrganizationSVG />

                        <div className="relative z-10">
                            <PersonCard
                                title="Ketua Yayasan"
                                name={chairman.name}
                                position={chairman.position}
                                period={chairman.period}
                                tone="green"
                                icon={Building2}
                                style={{
                                    left: POS.chairman.x,
                                    top: POS.chairman.y,
                                }}
                            />

                            <PersonCard
                                title="Wakil Ketua"
                                name={management.vice.name}
                                position={management.vice.position}
                                period={management.vice.period}
                                tone="blue"
                                icon={Users}
                                style={{
                                    left: POS.vice.x,
                                    top: POS.vice.y,
                                }}
                            />

                            <PersonCard
                                title="Sekretaris"
                                name={management.secretary.name}
                                position={management.secretary.position}
                                period={management.secretary.period}
                                tone="amber"
                                icon={Building2}
                                style={{
                                    left: POS.secretary.x,
                                    top: POS.secretary.y,
                                }}
                            />

                            <PersonCard
                                title="Bendahara"
                                name={management.treasurer.name}
                                position={management.treasurer.position}
                                period={management.treasurer.period}
                                tone="violet"
                                icon={ShieldCheck}
                                style={{
                                    left: POS.treasurer.x,
                                    top: POS.treasurer.y,
                                }}
                            />

                            {departments.map((department, index) => {
                                const Icon = departmentIcons[index] ?? GraduationCap;
                                const tone = departmentTones[index] ?? "education";
                                const pointList =
                                    "points" in department && Array.isArray(department.points)
                                        ? department.points
                                        : getDepartmentPoints(index);

                                return (
                                    <DepartmentCard
                                        key={department.id}
                                        title={getDepartmentTitle(index, department.title)}
                                        name={department.name}
                                        description={department.description}
                                        period={department.period}
                                        points={pointList}
                                        tone={tone}
                                        icon={Icon}
                                        style={{
                                            left: POS.departments.items[index]?.x ?? 0,
                                            top: POS.departments.y,
                                        }}
                                    />
                                );
                            })}

                            <BoardCard
                                style={{
                                    left: POS.board.x,
                                    top: POS.board.y,
                                }}
                            />
                        </div>

                        <div
                            className="pointer-events-none absolute left-1/2 top-[1010px] z-0 h-px w-[900px] -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-900/25 to-transparent"
                        />

                        <div
                            className="pointer-events-none absolute left-1/2 top-[1310px] z-0 flex -translate-x-1/2 items-center gap-3 rounded-full border border-emerald-100 bg-white/80 px-5 py-2 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur"
                        >
                            <Star size={14} />
                            <span>Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung</span>
                            <ChevronRight size={14} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
