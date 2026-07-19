import {
    ContactHero,
    ContactInfo,
    ContactForm,
    ContactMap,
    ContactSocial,
    ContactOfficeHours,
    ContactFAQ,
    ContactCTA,
} from "../components/contact";

export default function Contact() {
    return (
        <main className="overflow-hidden bg-slate-50">
            {/* Hero halaman kontak */}
            <ContactHero />

            {/* Informasi dan formulir kontak */}
            <section className="py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
                        <div className="space-y-8">
                            <ContactInfo />
                            <ContactOfficeHours />
                            <ContactSocial />
                        </div>

                        <ContactForm />
                    </div>
                </div>
            </section>

            {/* Lokasi yayasan */}
            <ContactMap />

            {/* Pertanyaan umum */}
            <ContactFAQ />

            {/* Ajakan menghubungi yayasan */}
            <ContactCTA />
        </main>
    );
}