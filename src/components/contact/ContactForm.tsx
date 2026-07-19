
import {
    CheckCircle2,
    LoaderCircle,
    Mail,
    MessageSquareText,
    Phone,
    Send,
    UserRound,
} from "lucide-react";
import {
    type ChangeEvent,
    type FormEvent,
    useState,
} from "react";

interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

interface ContactFormErrors {
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
}

const initialFormData: ContactFormData = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

export default function ContactForm() {
    const [formData, setFormData] =
        useState<ContactFormData>(initialFormData);

    const [errors, setErrors] =
        useState<ContactFormErrors>({});

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    const [isSuccess, setIsSuccess] =
        useState(false);

    const handleChange = (
        event: ChangeEvent<
            HTMLInputElement |
            HTMLTextAreaElement |
            HTMLSelectElement
        >,
    ) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        if (errors[name as keyof ContactFormErrors]) {
            setErrors((previousErrors) => ({
                ...previousErrors,
                [name]: undefined,
            }));
        }

        if (isSuccess) {
            setIsSuccess(false);
        }
    };

    const validateForm = () => {
        const newErrors: ContactFormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Nama lengkap wajib diisi.";
        } else if (formData.name.trim().length < 3) {
            newErrors.name =
                "Nama lengkap minimal terdiri dari 3 karakter.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email wajib diisi.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email,
            )
        ) {
            newErrors.email =
                "Format email belum benar.";
        }

        if (!formData.phone.trim()) {
            newErrors.phone =
                "Nomor telepon atau WhatsApp wajib diisi.";
        } else if (
            !/^[0-9+\-\s()]{10,16}$/.test(
                formData.phone,
            )
        ) {
            newErrors.phone =
                "Nomor telepon belum benar.";
        }

        if (!formData.subject) {
            newErrors.subject =
                "Silakan pilih subjek pesan.";
        }

        if (!formData.message.trim()) {
            newErrors.message =
                "Pesan wajib diisi.";
        } else if (
            formData.message.trim().length < 20
        ) {
            newErrors.message =
                "Pesan minimal terdiri dari 20 karakter.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>,
    ) => {
        event.preventDefault();

        setIsSuccess(false);

        const isValid = validateForm();

        if (!isValid) {
            return;
        }

        try {
            setIsSubmitting(true);

            /*
             * Ganti bagian ini dengan pemanggilan API
             * ketika backend sudah tersedia.
             *
             * Contoh:
             *
             * await contactService.sendMessage(formData);
             */

            await new Promise((resolve) => {
                window.setTimeout(resolve, 1200);
            });

            setFormData(initialFormData);
            setErrors({});
            setIsSuccess(true);
        } catch (error) {
            console.error(
                "Pesan gagal dikirim:",
                error,
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            id="form-kontak"
            className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
        >
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-green-100/70 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-[0.8fr_1.2fr]">
                    {/* Bagian kiri */}
                    <div className="relative overflow-hidden bg-linear-to-br from-green-950 via-green-800 to-emerald-700 p-7 text-white sm:p-10 lg:p-12">
                        <div
                            aria-hidden="true"
                            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-emerald-300/15 blur-3xl"
                        />

                        <div className="relative flex h-full flex-col">
                            <span className="w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                                Formulir Kontak
                            </span>

                            <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                                Sampaikan Pesan
                                <span className="block text-green-200">
                                    Kepada Kami
                                </span>
                            </h2>

                            <p className="mt-5 max-w-lg text-base leading-7 text-green-50">
                                Gunakan formulir ini untuk
                                menyampaikan pertanyaan, kritik,
                                saran, permohonan informasi, atau
                                kebutuhan lainnya kepada pihak
                                yayasan.
                            </p>

                            <div className="mt-10 space-y-5">
                                <ContactFeature
                                    icon={
                                        <MessageSquareText
                                            size={22}
                                        />
                                    }
                                    title="Pesan akan diteruskan"
                                    description="Pesan Anda akan diteruskan kepada bagian yang sesuai."
                                />

                                <ContactFeature
                                    icon={<Mail size={22} />}
                                    title="Balasan melalui email"
                                    description="Pastikan alamat email yang dimasukkan sudah benar."
                                />

                                <ContactFeature
                                    icon={<Phone size={22} />}
                                    title="Dapat dihubungi kembali"
                                    description="Nomor WhatsApp membantu petugas menghubungi Anda."
                                />
                            </div>

                            <div className="mt-auto pt-10">
                                <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                                    <p className="text-sm leading-6 text-green-50">
                                        Pesan biasanya ditanggapi
                                        pada jam pelayanan
                                        yayasan. Untuk kebutuhan
                                        mendesak, silakan hubungi
                                        admin melalui WhatsApp.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bagian formulir */}
                    <div className="p-6 sm:p-9 lg:p-12">
                        <div className="mb-8">
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-green-700">
                                Kirim pesan
                            </p>

                            <h3 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">
                                Lengkapi data berikut
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                                Kolom dengan tanda bintang wajib
                                diisi sebelum pesan dikirim.
                            </p>
                        </div>

                        {isSuccess && (
                            <div
                                role="status"
                                className="mb-6 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-800"
                            >
                                <CheckCircle2
                                    className="mt-0.5 shrink-0"
                                    size={21}
                                />

                                <div>
                                    <p className="font-bold">
                                        Pesan berhasil dikirim
                                    </p>

                                    <p className="mt-1 text-sm leading-6">
                                        Terima kasih. Pesan Anda
                                        telah diterima dan akan
                                        segera ditindaklanjuti.
                                    </p>
                                </div>
                            </div>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            noValidate
                            className="space-y-5"
                        >
                            <div className="grid gap-5 sm:grid-cols-2">
                                <FormField
                                    label="Nama lengkap"
                                    htmlFor="name"
                                    required
                                    error={errors.name}
                                >
                                    <div className="relative">
                                        <UserRound
                                            size={19}
                                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Masukkan nama lengkap"
                                            autoComplete="name"
                                            aria-invalid={
                                                Boolean(
                                                    errors.name,
                                                )
                                            }
                                            className={getInputClass(
                                                Boolean(
                                                    errors.name,
                                                ),
                                            )}
                                        />
                                    </div>
                                </FormField>

                                <FormField
                                    label="Alamat email"
                                    htmlFor="email"
                                    required
                                    error={errors.email}
                                >
                                    <div className="relative">
                                        <Mail
                                            size={19}
                                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="nama@email.com"
                                            autoComplete="email"
                                            aria-invalid={
                                                Boolean(
                                                    errors.email,
                                                )
                                            }
                                            className={getInputClass(
                                                Boolean(
                                                    errors.email,
                                                ),
                                            )}
                                        />
                                    </div>
                                </FormField>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <FormField
                                    label="Nomor WhatsApp"
                                    htmlFor="phone"
                                    required
                                    error={errors.phone}
                                >
                                    <div className="relative">
                                        <Phone
                                            size={19}
                                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Contoh: 081234567890"
                                            autoComplete="tel"
                                            aria-invalid={
                                                Boolean(
                                                    errors.phone,
                                                )
                                            }
                                            className={getInputClass(
                                                Boolean(
                                                    errors.phone,
                                                ),
                                            )}
                                        />
                                    </div>
                                </FormField>

                                <FormField
                                    label="Subjek pesan"
                                    htmlFor="subject"
                                    required
                                    error={errors.subject}
                                >
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        aria-invalid={Boolean(
                                            errors.subject,
                                        )}
                                        className={`${getBaseFieldClass(
                                            Boolean(
                                                errors.subject,
                                            ),
                                        )} px-4`}
                                    >
                                        <option value="">
                                            Pilih subjek
                                        </option>

                                        <option value="informasi-yayasan">
                                            Informasi yayasan
                                        </option>

                                        <option value="informasi-unit">
                                            Informasi unit pendidikan
                                        </option>

                                        <option value="ppdb">
                                            Penerimaan peserta didik baru
                                        </option>

                                        <option value="kerja-sama">
                                            Kerja sama
                                        </option>

                                        <option value="kritik-saran">
                                            Kritik dan saran
                                        </option>

                                        <option value="lainnya">
                                            Lainnya
                                        </option>
                                    </select>
                                </FormField>
                            </div>

                            <FormField
                                label="Isi pesan"
                                htmlFor="message"
                                required
                                error={errors.message}
                            >
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tuliskan pesan Anda secara jelas..."
                                    rows={6}
                                    aria-invalid={Boolean(
                                        errors.message,
                                    )}
                                    className={`${getBaseFieldClass(
                                        Boolean(
                                            errors.message,
                                        ),
                                    )} resize-none px-4 py-4`}
                                />

                                <div className="mt-2 flex justify-end">
                                    <span className="text-xs text-slate-400">
                                        {
                                            formData.message
                                                .length
                                        }{" "}
                                        karakter
                                    </span>
                                </div>
                            </FormField>

                            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                <input
                                    id="agreement"
                                    type="checkbox"
                                    required
                                    className="mt-1 h-4 w-4 rounded border-slate-300 accent-green-700"
                                />

                                <label
                                    htmlFor="agreement"
                                    className="text-sm leading-6 text-slate-600"
                                >
                                    Saya menyetujui bahwa data
                                    yang diberikan digunakan untuk
                                    keperluan komunikasi dan
                                    pelayanan informasi.
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-green-700 px-6 py-4 font-bold text-white shadow-lg shadow-green-700/20 transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-200 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {isSubmitting ? (
                                    <>
                                        <LoaderCircle
                                            size={20}
                                            className="animate-spin"
                                        />
                                        Mengirim pesan...
                                    </>
                                ) : (
                                    <>
                                        <Send size={20} />
                                        Kirim Pesan
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

interface ContactFeatureProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

function ContactFeature({
    icon,
    title,
    description,
}: ContactFeatureProps) {
    return (
        <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                {icon}
            </div>

            <div>
                <h3 className="font-bold text-white">
                    {title}
                </h3>

                <p className="mt-1 text-sm leading-6 text-green-100">
                    {description}
                </p>
            </div>
        </div>
    );
}

interface FormFieldProps {
    label: string;
    htmlFor: string;
    required?: boolean;
    error?: string;
    children: React.ReactNode;
}

function FormField({
    label,
    htmlFor,
    required = false,
    error,
    children,
}: FormFieldProps) {
    return (
        <div>
            <label
                htmlFor={htmlFor}
                className="mb-2 block text-sm font-bold text-slate-800"
            >
                {label}

                {required && (
                    <span className="ml-1 text-red-600">
                        *
                    </span>
                )}
            </label>

            {children}

            {error && (
                <p
                    role="alert"
                    className="mt-2 text-sm font-medium text-red-600"
                >
                    {error}
                </p>
            )}
        </div>
    );
}

function getBaseFieldClass(
    hasError: boolean,
) {
    return `
        min-h-13
        w-full
        rounded-2xl
        border
        bg-white
        text-sm
        text-slate-900
        outline-none
        transition
        placeholder:text-slate-400
        focus:ring-4
        ${hasError
            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
            : "border-slate-200 focus:border-green-600 focus:ring-green-100"
        }
    `;
}

function getInputClass(
    hasError: boolean,
) {
    return `
        ${getBaseFieldClass(hasError)}
        py-3
        pl-12
        pr-4
    `;
}
