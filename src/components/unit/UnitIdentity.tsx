import {
    Award,
    Building2,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    Hash,
    Mail,
    MapPin,
    Phone,
    School,
    UserRound,
} from "lucide-react";

interface UnitIdentityProps {
    unitName: string;
    shortName?: string;
    level: string;
    status?: string;
    npsn?: string;
    nsm?: string;
    accreditation?: string;
    accreditationYear?: string;
    headmaster?: string;
    establishedYear?: string;
    address: string;
    village?: string;
    district?: string;
    regency?: string;
    province?: string;
    phone?: string;
    email?: string;
    logo?: string;
    description?: string;
}

interface IdentityItemProps {
    icon: React.ElementType;
    label: string;
    value?: string;
}

function IdentityItem({
    icon: Icon,
    label,
    value,
}: IdentityItemProps) {
    if (!value) return null;

    return (
        <div className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                <Icon size={21} />
            </div>

            <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {label}
                </p>

                <p className="mt-1 break-words text-sm font-semibold leading-6 text-slate-800">
                    {value}
                </p>
            </div>
        </div>
    );
}

export default function UnitIdentity({
    unitName,
    shortName,
    level,
    status = "Swasta",
    npsn,
    nsm,
    accreditation = "Terakreditasi",
    accreditationYear,
    headmaster,
    establishedYear,
    address,
    village,
    district,
    regency,
    province,
    phone,
    email,
    logo,
    description = "Unit pendidikan di bawah naungan Yayasan Pondok Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung yang berkomitmen memberikan pendidikan berkualitas, berkarakter, dan berlandaskan nilai-nilai Islam.",
}: UnitIdentityProps) {
    const fullAddress = [
        address,
        village,
        district,
        regency,
        province,
    ]
        .filter(Boolean)
        .join(", ");

    const accreditationText = accreditationYear
        ? `${accreditation} · Tahun ${accreditationYear}`
        : accreditation;

    return (
        <section className="bg-slate-50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                        <Building2 size={17} />
                        Identitas Unit Pendidikan
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Profil Resmi
                        <span className="text-emerald-700">
                            {" "}
                            {shortName || unitName}
                        </span>
                    </h2>

                    <p className="mt-4 leading-7 text-slate-600">
                        Informasi resmi mengenai identitas, legalitas, dan
                        lokasi unit pendidikan.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 lg:grid-cols-[380px_1fr]">
                    {/* Identity Card */}
                    <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-950 via-emerald-800 to-green-700 p-7 text-white shadow-xl sm:p-8">
                        {/* Decorations */}
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
                        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

                        <div className="relative">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white p-2 shadow-lg">
                                    {logo ? (
                                        <img
                                            src={logo}
                                            alt={`Logo ${unitName}`}
                                            className="h-full w-full object-contain"
                                        />
                                    ) : (
                                        <School
                                            size={40}
                                            className="text-emerald-700"
                                        />
                                    )}
                                </div>

                                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-sm">
                                    <CheckCircle2 size={15} />
                                    {status}
                                </span>
                            </div>

                            <div className="mt-8">
                                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
                                    {level}
                                </p>

                                <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                                    {unitName}
                                </h3>

                                {shortName && (
                                    <p className="mt-2 text-sm font-medium text-emerald-100">
                                        {shortName}
                                    </p>
                                )}
                            </div>

                            <p className="mt-6 text-sm leading-7 text-emerald-50/90">
                                {description}
                            </p>

                            <div className="mt-8 grid grid-cols-2 gap-3">
                                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                    <p className="text-xs text-emerald-200">
                                        Akreditasi
                                    </p>

                                    <p className="mt-1 font-bold">
                                        {accreditation}
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                    <p className="text-xs text-emerald-200">
                                        Jenjang
                                    </p>

                                    <p className="mt-1 font-bold">
                                        {level}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Detail Information */}
                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
                        <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-semibold text-emerald-700">
                                    Data Unit
                                </p>

                                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                                    Informasi Identitas Sekolah
                                </h3>
                            </div>

                            <div className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                                <GraduationCap size={20} />
                                {level}
                            </div>
                        </div>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <IdentityItem
                                icon={School}
                                label="Nama Unit"
                                value={unitName}
                            />

                            <IdentityItem
                                icon={GraduationCap}
                                label="Jenjang Pendidikan"
                                value={level}
                            />

                            <IdentityItem
                                icon={Hash}
                                label="NPSN"
                                value={npsn}
                            />

                            <IdentityItem
                                icon={Hash}
                                label="NSM"
                                value={nsm}
                            />

                            <IdentityItem
                                icon={Award}
                                label="Akreditasi"
                                value={accreditationText}
                            />

                            <IdentityItem
                                icon={UserRound}
                                label="Kepala Sekolah"
                                value={headmaster}
                            />

                            <IdentityItem
                                icon={CalendarDays}
                                label="Tahun Berdiri"
                                value={establishedYear}
                            />

                            <IdentityItem
                                icon={Building2}
                                label="Status Sekolah"
                                value={status}
                            />

                            <IdentityItem
                                icon={Phone}
                                label="Nomor Telepon"
                                value={phone}
                            />

                            <IdentityItem
                                icon={Mail}
                                label="Email"
                                value={email}
                            />
                        </div>

                        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                            <div className="flex gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        Alamat Lengkap
                                    </p>

                                    <p className="mt-2 text-sm font-semibold leading-7 text-slate-800">
                                        {fullAddress}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}