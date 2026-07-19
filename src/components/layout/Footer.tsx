
import { useState } from "react";
import {
    ChevronDown,
    Clock3,
    Download,
    GraduationCap,
    Info,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Settings,
    ShieldCheck,
} from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

interface FooterLink {
    label: string;
    href: string;
}

interface MobileMenuProps {
    title: string;
    icon: React.ReactNode;
    links: FooterLink[];
}

const profileLinks: FooterLink[] = [
    { label: "Sejarah", href: "/profil/sejarah" },
    { label: "Visi & Misi", href: "/profil/visi-misi" },
    { label: "Struktur Organisasi", href: "/profil/struktur" },
    { label: "Sambutan Ketua", href: "/profil/sambutan" },
    { label: "Prestasi", href: "/profil/prestasi" },
];

const unitLinks: FooterLink[] = [
    { label: "RA NW", href: "/unit/ra" },
    { label: "MI NW 01", href: "/unit/mi01" },
    { label: "MI NW 02", href: "/unit/mi02" },
    { label: "MTs NW", href: "/unit/mts" },
    { label: "MA NW", href: "/unit/ma" },
    { label: "SMK Al Ikhlas NW", href: "/unit/smk" },
];

const informationLinks: FooterLink[] = [
    { label: "Berita", href: "/berita" },
    { label: "Galeri", href: "/galeri" },
    { label: "Agenda", href: "/agenda" },
    { label: "PPDB", href: "/ppdb" },
    { label: "Alumni", href: "/alumni" },
    { label: "Kontak", href: "/kontak" },
];

const serviceLinks: FooterLink[] = [
    { label: "E-Learning", href: "/e-learning" },
    { label: "Perpustakaan", href: "/perpustakaan" },
    { label: "Beasiswa", href: "/beasiswa" },
    { label: "Unduhan", href: "/unduhan" },
    { label: "FAQ", href: "/faq" },
];

function FooterLinkList({ links }: { links: FooterLink[] }) {
    return (
        <ul className="space-y-3">
            {links.map((item) => (
                <li key={item.href}>
                    <Link
                        to={item.href}
                        className="
                            group
                            flex
                            items-center
                            gap-2
                            text-sm
                            text-emerald-50/80
                            transition
                            duration-300
                            hover:translate-x-1
                            hover:text-lime-300
                        "
                    >
                        <span
                            className="
                                text-base
                                text-emerald-400
                                transition
                                group-hover:text-lime-300
                            "
                        >
                            ›
                        </span>

                        {item.label}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
    return (
        <h3
            className="
                mb-5
                text-xs
                font-bold
                uppercase
                tracking-[0.12em]
                text-emerald-400
            "
        >
            {children}
        </h3>
    );
}

function SocialMedia() {
    const socialItemClass =
        "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:border-lime-400/50 hover:bg-lime-400 hover:text-emerald-950";

    return (
        <div className="flex items-center gap-3">
            <a
                href="#"
                aria-label="Facebook"
                className={socialItemClass}
            >
                <span className="text-xl font-extrabold">f</span>
            </a>

            <a
                href="#"
                aria-label="Instagram"
                className={socialItemClass}
            >
                <FaInstagram size={19} />
            </a>

            <a
                href="#"
                aria-label="YouTube"
                className={socialItemClass}
            >
                <FaYoutube size={20} />
            </a>

            <a
                href="#"
                aria-label="WhatsApp"
                className={socialItemClass}
            >
                <MessageCircle size={19} />
            </a>
        </div>
    );
}

function ContactInformation() {
    return (
        <div className="space-y-4">
            <div className="flex items-start gap-3">
                <MapPin
                    size={20}
                    className="mt-0.5 shrink-0 text-lime-400"
                />

                <p className="text-sm leading-6 text-emerald-50/80">
                    Bagik Payung, Kecamatan Suralaga,
                    <br />
                    Kabupaten Lombok Timur,
                    <br />
                    Nusa Tenggara Barat
                </p>
            </div>

            <a
                href="tel:+6281234567890"
                className="
                    flex
                    items-center
                    gap-3
                    text-sm
                    text-emerald-50/80
                    transition
                    hover:text-lime-300
                "
            >
                <Phone
                    size={19}
                    className="shrink-0 text-lime-400"
                />

                +62 812-3456-7890
            </a>

            <a
                href="mailto:info@alikhlasnw.sch.id"
                className="
                    flex
                    items-center
                    gap-3
                    text-sm
                    text-emerald-50/80
                    transition
                    hover:text-lime-300
                "
            >
                <Mail
                    size={19}
                    className="shrink-0 text-lime-400"
                />

                info@alikhlasnw.sch.id
            </a>

            <div className="flex items-start gap-3">
                <Clock3
                    size={19}
                    className="mt-0.5 shrink-0 text-lime-400"
                />

                <div className="text-sm leading-6 text-emerald-50/80">
                    <p>Senin–Jumat: 07.00–16.00</p>
                    <p>Sabtu: 07.00–12.00</p>
                </div>
            </div>
        </div>
    );
}

function MobileAccordion({
    title,
    icon,
    links,
}: MobileMenuProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-white/10">
            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-expanded={isOpen}
                className="
                    flex
                    w-full
                    items-center
                    justify-between
                    py-4
                    text-left
                "
            >
                <span className="flex items-center gap-3">
                    <span className="text-lime-400">{icon}</span>

                    <span
                        className="
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-white
                        "
                    >
                        {title}
                    </span>
                </span>

                <ChevronDown
                    size={17}
                    className={`
                        text-emerald-200
                        transition-transform
                        duration-300
                        ${isOpen ? "rotate-180" : ""}
                    `}
                />
            </button>

            <div
                className={`
                    grid
                    transition-all
                    duration-300
                    ease-in-out
                    ${isOpen
                        ? "grid-rows-[1fr] pb-4 opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                `}
            >
                <div className="overflow-hidden">
                    <ul className="space-y-1 pl-8">
                        {links.map((item) => (
                            <li key={item.href}>
                                <Link
                                    to={item.href}
                                    className="
                                        block
                                        rounded-lg
                                        px-3
                                        py-2
                                        text-sm
                                        text-emerald-50/70
                                        transition
                                        hover:bg-white/5
                                        hover:text-lime-300
                                    "
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

function MobileContactAccordion() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-white/10">
            <button
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-expanded={isOpen}
                className="
                    flex
                    w-full
                    items-center
                    justify-between
                    py-4
                    text-left
                "
            >
                <span className="flex items-center gap-3">
                    <Phone size={17} className="text-lime-400" />

                    <span
                        className="
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-white
                        "
                    >
                        Kontak Kami
                    </span>
                </span>

                <ChevronDown
                    size={17}
                    className={`
                        text-emerald-200
                        transition-transform
                        duration-300
                        ${isOpen ? "rotate-180" : ""}
                    `}
                />
            </button>

            <div
                className={`
                    grid
                    transition-all
                    duration-300
                    ease-in-out
                    ${isOpen
                        ? "grid-rows-[1fr] pb-5 opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                `}
            >
                <div className="overflow-hidden pl-8">
                    <ContactInformation />
                </div>
            </div>
        </div>
    );
}

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer
            className="
                relative
                overflow-hidden
                bg-emerald-950
                text-white
            "
        >
            {/* Background decoration */}
            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -left-20
                    top-20
                    h-64
                    w-64
                    rounded-full
                    border
                    border-emerald-700/20
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -right-24
                    bottom-10
                    h-80
                    w-80
                    rounded-full
                    border
                    border-emerald-700/20
                "
            />

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.13),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(132,204,22,0.08),transparent_30%)]
                "
            />

            {/* Main footer */}
            <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                {/* Desktop and tablet */}
                <div className="hidden gap-10 md:grid md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr_1.35fr]">
                    {/* Brand */}
                    <div className="lg:pr-8">
                        <Link
                            to="/"
                            className="
                                inline-flex
                                items-center
                                gap-4
                                rounded-xl
                                focus:outline-none
                                focus:ring-2
                                focus:ring-lime-400
                            "
                        >
                            <div
                                className="
                                    flex
                                    h-17
                                    w-17
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    border
                                    border-lime-400/30
                                    bg-white/10
                                    p-2
                                    shadow-xl
                                    backdrop-blur-sm
                                "
                            >
                                <img
                                    src="/images/logo/yppalikhlas-rbg.png"
                                    alt="Logo Yayasan Al Ikhlas NW"
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <div>
                                <p
                                    className="
                                        text-sm
                                        font-semibold
                                        uppercase
                                        tracking-[0.16em]
                                        text-emerald-300
                                    "
                                >
                                    Yayasan
                                </p>

                                <h2
                                    className="
                                        max-w-56
                                        text-base
                                        font-bold
                                        leading-snug
                                        text-white
                                        lg:text-lg
                                    "
                                >
                                    Pondok Pesantren Al Ikhlas NW
                                </h2>

                                <p className="mt-1 text-xs text-emerald-100/70">
                                    Unggul, Islami, dan Berkarakter
                                </p>
                            </div>
                        </Link>

                        <p
                            className="
                                mt-6
                                max-w-sm
                                text-sm
                                leading-7
                                text-emerald-50/75
                            "
                        >
                            Berkomitmen memberikan pendidikan terbaik
                            yang memadukan ilmu pengetahuan, nilai
                            keislaman, dan pembentukan karakter untuk
                            melahirkan generasi yang unggul serta
                            berakhlak mulia.
                        </p>

                        <a
                            href="/documents/brosur-ppdb.pdf"
                            className="
                                mt-6
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                border
                                border-lime-400/60
                                px-5
                                py-2.5
                                text-sm
                                font-medium
                                text-white
                                transition
                                duration-300
                                hover:-translate-y-0.5
                                hover:bg-lime-400
                                hover:text-emerald-950
                            "
                        >
                            <Download size={17} />
                            Unduh Brosur
                        </a>

                        <div className="mt-6">
                            <SocialMedia />
                        </div>
                    </div>

                    {/* Profile */}
                    <div className="lg:border-l lg:border-white/10 lg:pl-8">
                        <FooterHeading>Tentang Kami</FooterHeading>
                        <FooterLinkList links={profileLinks} />
                    </div>

                    {/* Units */}
                    <div>
                        <FooterHeading>Unit Pendidikan</FooterHeading>
                        <FooterLinkList links={unitLinks} />
                    </div>

                    {/* Information and service */}
                    <div className="space-y-9">
                        <div>
                            <FooterHeading>Informasi</FooterHeading>
                            <FooterLinkList links={informationLinks} />
                        </div>

                        <div className="lg:hidden">
                            <FooterHeading>Layanan</FooterHeading>
                            <FooterLinkList links={serviceLinks} />
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="border-l border-white/10 pl-8">
                        <FooterHeading>Kontak Kami</FooterHeading>
                        <ContactInformation />

                        <div className="mt-8 hidden lg:block">
                            <FooterHeading>Layanan</FooterHeading>
                            <FooterLinkList links={serviceLinks} />
                        </div>
                    </div>
                </div>

                {/* Mobile */}
                <div className="md:hidden">
                    <Link
                        to="/"
                        className="flex items-center gap-3"
                    >
                        <div
                            className="
                                flex
                                h-15
                                w-15
                                shrink-0
                                items-center
                                justify-center
                                rounded-xl
                                border
                                border-lime-400/30
                                bg-white/10
                                p-2
                            "
                        >
                            <img
                                src="/images/logo/yppalikhlas-rbg.png"
                                alt="Logo Yayasan Al Ikhlas NW"
                                className="h-full w-full object-contain"
                            />
                        </div>

                        <div>
                            <p
                                className="
                                    text-[11px]
                                    font-semibold
                                    uppercase
                                    tracking-[0.14em]
                                    text-emerald-300
                                "
                            >
                                Yayasan
                            </p>

                            <h2 className="text-sm font-bold leading-snug">
                                Pondok Pesantren
                                <br />
                                Al Ikhlas NW
                            </h2>

                            <p className="mt-1 text-[11px] text-emerald-100/65">
                                Unggul, Islami, Berkarakter
                            </p>
                        </div>
                    </Link>

                    <p className="mt-5 text-sm leading-6 text-emerald-50/70">
                        Membangun generasi yang unggul dalam ilmu,
                        berkarakter Islami, dan berakhlak mulia.
                    </p>

                    <div className="mt-7 border-t border-white/10">
                        <MobileAccordion
                            title="Tentang Kami"
                            icon={<Info size={17} />}
                            links={profileLinks}
                        />

                        <MobileAccordion
                            title="Unit Pendidikan"
                            icon={<GraduationCap size={17} />}
                            links={unitLinks}
                        />

                        <MobileAccordion
                            title="Informasi"
                            icon={<Info size={17} />}
                            links={informationLinks}
                        />

                        <MobileAccordion
                            title="Layanan"
                            icon={<Settings size={17} />}
                            links={serviceLinks}
                        />

                        <MobileContactAccordion />
                    </div>

                    <div className="mt-7">
                        <div className="flex items-center gap-4">
                            <div className="h-px flex-1 bg-white/15" />

                            <p
                                className="
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wider
                                    text-emerald-100
                                "
                            >
                                Ikuti Kami
                            </p>

                            <div className="h-px flex-1 bg-white/15" />
                        </div>

                        <div className="mt-5 flex justify-center">
                            <SocialMedia />
                        </div>
                    </div>

                    <a
                        href="/documents/brosur-ppdb.pdf"
                        className="
                            mt-7
                            flex
                            w-full
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            border
                            border-lime-400/50
                            bg-white/5
                            px-5
                            py-3
                            text-sm
                            font-semibold
                            transition
                            hover:bg-lime-400
                            hover:text-emerald-950
                        "
                    >
                        <Download size={17} />
                        Unduh Brosur PPDB
                    </a>
                </div>
            </div>

            {/* Bottom footer */}
            <div className="relative border-t border-lime-400/35">
                <div
                    className="
                        mx-auto
                        flex
                        max-w-7xl
                        flex-col
                        items-center
                        justify-between
                        gap-5
                        px-5
                        py-6
                        sm:px-6
                        md:flex-row
                        lg:px-8
                    "
                >
                    <div className="flex items-center gap-3">
                        <ShieldCheck
                            size={24}
                            className="shrink-0 text-lime-400"
                        />

                        <div>
                            <p className="text-xs font-medium text-white">
                                Lembaga Pendidikan Terpercaya
                            </p>

                            <p className="text-[11px] text-emerald-100/60">
                                Yayasan Pondok Pesantren Al Ikhlas NW
                            </p>
                        </div>
                    </div>

                    <p
                        className="
                            text-center
                            text-xs
                            leading-5
                            text-emerald-100/65
                        "
                    >
                        © {currentYear} Yayasan Pondok Pesantren Al Ikhlas NW.
                        <br className="sm:hidden" /> Hak cipta dilindungi.
                    </p>

                    <div
                        className="
                            flex
                            items-center
                            gap-3
                            text-xs
                            text-emerald-100/65
                        "
                    >
                        <Link
                            to="/kebijakan-privasi"
                            className="transition hover:text-lime-300"
                        >
                            Kebijakan Privasi
                        </Link>

                        <span className="text-white/25">|</span>

                        <Link
                            to="/syarat-ketentuan"
                            className="transition hover:text-lime-300"
                        >
                            Syarat & Ketentuan
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}