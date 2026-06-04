type MobileMenuProps = {
    isOpen: boolean;
};

const MobileMenu: React.FC<MobileMenuProps> = ({
    isOpen,
}) => {
    if (!isOpen) return null;

    return (
        <div className="md:hidden mt-6 border-t pt-5 space-y-5 text-gray-700">

            <p className="font-semibold">Beranda</p>

            <div>
                <p className="font-semibold mb-2">
                    Profil
                </p>

                <div className="ml-4 flex flex-col gap-2 text-sm">
                    <a href="SejarahPP.tsx">Sejarah Pesantren</a>
                    <a href="#">Visi & Misi</a>
                    <a href="#">Struktur Organisasi</a>
                    <a href="#">Sambutan Pimpinan</a>
                </div>
            </div>

            <div>
                <p className="font-semibold mb-2">
                    Pendidikan
                </p>

                <div className="ml-4 flex flex-col gap-2 text-sm">
                    <a href="#">Tahfidz Qur’an</a>
                    <a href="#">Bahasa Arab</a>
                    <a href="#">Teknologi & IT</a>
                </div>
            </div>

            <p className="font-semibold">Galeri</p>
            <p className="font-semibold">Kontak</p>

        </div>
    );
};

export default MobileMenu;