
import {
    ArrowRight,
    CheckCircle2,
    Mail,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import {
    useState,
    type FormEvent,
} from "react";

interface NewsNewsletterProps {
    title?: string;
    description?: string;
    className?: string;
    compact?: boolean;
    onSubscribe?: (email: string) => void;
}

export default function NewsNewsletter({
    title = "Dapatkan Informasi Terbaru",
    description = "Berlangganan untuk menerima berita, agenda, pengumuman, dan informasi penting dari Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung.",
    className = "",
    compact = false,
    onSubscribe,
}: NewsNewsletterProps) {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const validateEmail = (value: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    };

    const handleSubmit = (
        event: FormEvent<HTMLFormElement>,
    ) => {
        event.preventDefault();

        const cleanEmail = email.trim().toLowerCase();

        setError("");
        setIsSuccess(false);

        if (!cleanEmail) {
            setError("Alamat email wajib diisi.");
            return;
        }

        if (!validateEmail(cleanEmail)) {
            setError("Masukkan alamat email yang valid.");
            return;
        }

        onSubscribe?.(cleanEmail);

        setIsSuccess(true);
        setEmail("");
    };

    if (compact) {
        return (
            <section
                className={`
                    relative
                    overflow-hidden
                    rounded-3xl
                    bg-linear-to-br
                    from-emerald-900
                    via-green-800
                    to-emerald-700
                    p-5
                    text-white
                    shadow-xl
                    sm:p-6
                    ${className}
                `}
            >
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -bottom-20 -left-14 h-44 w-44 rounded-full bg-lime-300/10 blur-3xl" />

                <div className="relative">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
                        <Mail size={22} />
                    </span>

                    <h2 className="mt-5 text-2xl font-bold">
                        {title}
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-emerald-100">
                        {description}
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 space-y-3"
                        noValidate
                    >
                        <div>
                            <label
                                htmlFor="newsletter-email-compact"
                                className="sr-only"
                            >
                                Alamat email
                            </label>

                            <input
                                id="newsletter-email-compact"
                                type="email"
                                value={email}
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    setError("");
                                    setIsSuccess(false);
                                }}
                                placeholder="Masukkan alamat email"
                                aria-invalid={Boolean(error)}
                                aria-describedby={
                                    error
                                        ? "newsletter-error-compact"
                                        : undefined
                                }
                                className={`
                                    w-full
                                    rounded-2xl
                                    border
                                    bg-white/10
                                    px-4
                                    py-3.5
                                    text-sm
                                    text-white
                                    outline-none
                                    backdrop-blur-md
                                    transition
                                    placeholder:text-emerald-100/70
                                    focus:bg-white/15
                                    focus:ring-4
                                    ${error
                                        ? "border-red-300 focus:border-red-300 focus:ring-red-300/20"
                                        : "border-white/20 focus:border-white/50 focus:ring-white/10"
                                    }
                                `}
                            />
                        </div>

                        <button
                            type="submit"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-white/20"
                        >
                            Berlangganan
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    {error && (
                        <p
                            id="newsletter-error-compact"
                            className="mt-3 text-sm font-medium text-red-200"
                        >
                            {error}
                        </p>
                    )}

                    {isSuccess && (
                        <div className="mt-4 flex items-start gap-2 rounded-2xl bg-white/10 p-3 text-sm text-emerald-50">
                            <CheckCircle2
                                size={18}
                                className="mt-0.5 shrink-0"
                            />

                            <span>
                                Berhasil berlangganan informasi terbaru.
                            </span>
                        </div>
                    )}

                    <div className="mt-4 flex items-center gap-2 text-xs text-emerald-100/80">
                        <ShieldCheck
                            size={15}
                            className="shrink-0"
                        />

                        <span>
                            Alamat email Anda akan dijaga dengan aman.
                        </span>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            className={`
                relative
                overflow-hidden
                bg-linear-to-br
                from-emerald-950
                via-green-900
                to-emerald-800
                py-14
                text-white
                sm:py-16
                lg:py-20
                ${className}
            `}
        >
            {/* Dekorasi */}
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />
            <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-lime-300/10 blur-3xl" />

            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                }}
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl">
                    <div className="grid items-center gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.8fr)] lg:p-12">
                        {/* Konten kiri */}
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-100">
                                <Sparkles size={17} />
                                Informasi Langsung ke Email
                            </div>

                            <h2 className="mt-6 max-w-2xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                                {title}
                            </h2>

                            <p className="mt-5 max-w-2xl text-sm leading-7 text-emerald-100 sm:text-base">
                                {description}
                            </p>

                            <div className="mt-7 grid gap-3 sm:grid-cols-2">
                                <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
                                    <CheckCircle2
                                        size={20}
                                        className="mt-0.5 shrink-0 text-lime-300"
                                    />

                                    <div>
                                        <h3 className="text-sm font-semibold">
                                            Berita Terbaru
                                        </h3>

                                        <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                                            Informasi terbaru dari seluruh unit
                                            pendidikan.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-4">
                                    <CheckCircle2
                                        size={20}
                                        className="mt-0.5 shrink-0 text-lime-300"
                                    />

                                    <div>
                                        <h3 className="text-sm font-semibold">
                                            Pengumuman Penting
                                        </h3>

                                        <p className="mt-1 text-xs leading-5 text-emerald-100/80">
                                            Agenda, PPDB, dan pengumuman resmi
                                            yayasan.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form kanan */}
                        <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-xl sm:p-7">
                            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                                <Mail size={25} />
                            </span>

                            <h3 className="mt-5 text-2xl font-bold">
                                Daftar Newsletter
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Masukkan email aktif Anda untuk mulai
                                berlangganan.
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="mt-6"
                                noValidate
                            >
                                <label
                                    htmlFor="newsletter-email"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Alamat Email
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="newsletter-email"
                                        type="email"
                                        value={email}
                                        onChange={(event) => {
                                            setEmail(event.target.value);
                                            setError("");
                                            setIsSuccess(false);
                                        }}
                                        placeholder="contoh@email.com"
                                        aria-invalid={Boolean(error)}
                                        aria-describedby={
                                            error
                                                ? "newsletter-error"
                                                : undefined
                                        }
                                        className={`
                                            w-full
                                            rounded-2xl
                                            border
                                            bg-slate-50
                                            py-3.5
                                            pl-12
                                            pr-4
                                            text-sm
                                            text-slate-800
                                            outline-none
                                            transition
                                            placeholder:text-slate-400
                                            focus:bg-white
                                            focus:ring-4
                                            ${error
                                                ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                                                : "border-slate-200 focus:border-emerald-500 focus:ring-emerald-100"
                                            }
                                        `}
                                    />
                                </div>

                                {error && (
                                    <p
                                        id="newsletter-error"
                                        className="mt-2 text-sm font-medium text-red-600"
                                    >
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
                                >
                                    Mulai Berlangganan
                                    <ArrowRight size={18} />
                                </button>
                            </form>

                            {isSuccess && (
                                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0"
                                    />

                                    <div>
                                        <p className="font-semibold">
                                            Pendaftaran berhasil
                                        </p>

                                        <p className="mt-1 leading-5">
                                            Anda akan menerima informasi
                                            terbaru melalui email.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500">
                                <ShieldCheck
                                    size={16}
                                    className="mt-0.5 shrink-0 text-emerald-600"
                                />

                                <span>
                                    Kami menjaga privasi Anda dan tidak akan
                                    membagikan alamat email kepada pihak lain.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}