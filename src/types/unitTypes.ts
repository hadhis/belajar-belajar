// src/data/unit.ts

import type { LucideIcon } from "lucide-react";

import {
    Baby,
    BookOpen,
    BriefcaseBusiness,
    Building2,
    GraduationCap,
    School,
} from "lucide-react";

/**

* Tipe warna yang digunakan oleh setiap unit.
* Nilainya berupa class Tailwind CSS.
  */
export interface UnitColor {
    iconBackground: string;
    iconText: string;
    hoverBackground: string;
    activeBackground: string;
    activeBorder: string;
}

/**

* Struktur data setiap unit pendidikan.
  */
export interface UnitItem {
    id: string;
    name: string;
    shortName: string;
    description: string;
    path: string;
    icon: LucideIcon;
    color: UnitColor;
}

/**

* Data utama unit pendidikan.
*
* Path pada data ini harus sama persis dengan path
* yang didaftarkan di AppRoutes.tsx.
  */
export const units: UnitItem[] = [
    {
        id: "ra",
        name: "RA NW Bagik Payung",
        shortName: "RA",
        description: "Raudhatul Athfal NW Bagik Payung",
        path: "/unit/ra",
        icon: Baby,
        color: {
            iconBackground: "bg-pink-100",
            iconText: "text-pink-600",
            hoverBackground: "hover:bg-pink-50",
            activeBackground: "bg-pink-50",
            activeBorder: "border-pink-300",
        },
    },
    {
        id: "mi01",
        name: "MI NW 01 Bagik Payung",
        shortName: "MI 01",
        description: "Madrasah Ibtidaiyah NW 01 Bagik Payung",
        path: "/unit/mi01",
        icon: School,
        color: {
            iconBackground: "bg-blue-100",
            iconText: "text-blue-600",
            hoverBackground: "hover:bg-blue-50",
            activeBackground: "bg-blue-50",
            activeBorder: "border-blue-300",
        },
    },
    {
        id: "mi02",
        name: "MI NW 02 Bagik Payung",
        shortName: "MI 02",
        description: "Madrasah Ibtidaiyah NW 02 Bagik Payung",
        path: "/unit/mi02",
        icon: BookOpen,
        color: {
            iconBackground: "bg-cyan-100",
            iconText: "text-cyan-600",
            hoverBackground: "hover:bg-cyan-50",
            activeBackground: "bg-cyan-50",
            activeBorder: "border-cyan-300",
        },
    },
    {
        id: "mts",
        name: "MTs NW Bagik Payung",
        shortName: "MTs",
        description: "Madrasah Tsanawiyah NW Bagik Payung",
        path: "/unit/mts",
        icon: GraduationCap,
        color: {
            iconBackground: "bg-purple-100",
            iconText: "text-purple-600",
            hoverBackground: "hover:bg-purple-50",
            activeBackground: "bg-purple-50",
            activeBorder: "border-purple-300",
        },
    },
    {
        id: "ma",
        name: "MA NW Bagik Payung",
        shortName: "MA",
        description: "Madrasah Aliyah NW Bagik Payung",
        path: "/unit/ma",
        icon: Building2,
        color: {
            iconBackground: "bg-amber-100",
            iconText: "text-amber-600",
            hoverBackground: "hover:bg-amber-50",
            activeBackground: "bg-amber-50",
            activeBorder: "border-amber-300",
        },
    },
    {
        id: "smk",
        name: "SMK Al Ikhlas NW",
        shortName: "SMK",
        description: "Sekolah Menengah Kejuruan Al Ikhlas NW",
        path: "/unit/smk",
        icon: BriefcaseBusiness,
        color: {
            iconBackground: "bg-rose-100",
            iconText: "text-rose-600",
            hoverBackground: "hover:bg-rose-50",
            activeBackground: "bg-rose-50",
            activeBorder: "border-rose-300",
        },
    },
];

/**

* Mengambil data unit berdasarkan ID.
*
* Contoh:
* const mi01 = getUnitById("mi01");
  */
export function getUnitById(
    id: string,
): UnitItem | undefined {
    return units.find((unit) => unit.id === id);
}

/**

* Mengambil data unit berdasarkan URL/path.
*
* Contoh:
* const unit = getUnitByPath("/unit/mi01");
  */
export function getUnitByPath(
    path: string,
): UnitItem | undefined {
    return units.find((unit) => unit.path === path);
}
