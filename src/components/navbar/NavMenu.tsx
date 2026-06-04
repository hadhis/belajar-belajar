
import DropdownMenu from "./DropDownMenu";
import NavItem from "./ItemNav";

const NavMenu: React.FC = () => {
    return (
        <div className="hidden md:flex items-center gap-8 text-gray-700">

            <NavItem title="Beranda" />

            <DropdownMenu
                title="Profil"
                items={[
                    "Sejarah Pesantren",
                    "Visi & Misi",
                    "Struktur Organisasi",
                    "Sambutan Pimpinan",
                ]}
            />

            <DropdownMenu
                title="Lembaga Pendidikan"
                items={[
                    "RA NW Bagik Payung",
                    "MI NW Bagik Payung",
                    "MI NW 02 Bagik Payung",
                    "MTs NW Bagik Payung",
                    "MA NW Bagik Payung",
                    "SMK Al Ikhlas NW",
                ]}
            />

            <DropdownMenu
                title="Kegiatan"
                items={[
                    "Kajian Islami",
                    "Ekstrakurikuler",
                    "Agenda Santri",
                ]}
            />

            <NavItem title="Galeri" />
            <NavItem title="Kontak" />

        </div>
    );
};

export default NavMenu;