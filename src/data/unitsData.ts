// src/data/units.ts

import type { LucideIcon } from "lucide-react";

import {
    Baby,
    School,
    BookOpen,
    GraduationCap,
    Building2,
    BriefcaseBusiness,
} from "lucide-react";

export interface UnitItem {
    id: string;
    name: string;
    shortName: string;
    description: string;
    icon: LucideIcon;

    path: string;

    color: {
        bg: string;
        text: string;
        hover: string;
        border: string;
    };
}

export const units: UnitItem[] = [
    {
        id: "ra",
        name: "RA NW Bagik Payung",
        shortName: "RA",
        description: "Raudhatul Athfal",
        icon: Baby,
        path: "/unit/ra",
        color: {
            bg: "bg-pink-100",
            text: "text-pink-600",
            hover: "hover:bg-pink-50",
            border: "border-pink-200",
        },
    },

    {
        id: "mi01",
        name: "MI NW 01 Bagik Payung",
        shortName: "MI 01",
        description: "Madrasah Ibtidaiyah NW 01",
        icon: School,
        path: "/unit/mi01",
        color: {
            bg: "bg-blue-100",
            text: "text-blue-600",
            hover: "hover:bg-blue-50",
            border: "border-blue-200",
        },
    },

    {
        id: "mi02",
        name: "MI NW 02 Bagik Payung",
        shortName: "MI 02",
        description: "Madrasah Ibtidaiyah NW 02",
        icon: BookOpen,
        path: "/unit/mi02",
        color: {
            bg: "bg-cyan-100",
            text: "text-cyan-600",
            hover: "hover:bg-cyan-50",
            border: "border-cyan-200",
        },
    },

    {
        id: "mts",
        name: "MTs NW Bagik Payung",
        shortName: "MTs",
        description: "Madrasah Tsanawiyah",
        icon: GraduationCap,
        path: "/unit/mts",
        color: {
            bg: "bg-purple-100",
            text: "text-purple-600",
            hover: "hover:bg-purple-50",
            border: "border-purple-200",
        },
    },

    {
        id: "ma",
        name: "MA NW Bagik Payung",
        shortName: "MA",
        description: "Madrasah Aliyah",
        icon: Building2,
        path: "/unit/ma",
        color: {
            bg: "bg-amber-100",
            text: "text-amber-600",
            hover: "hover:bg-amber-50",
            border: "border-amber-200",
        },
    },

    {
        id: "smk",
        name: "SMK Al Ikhlas NW",
        shortName: "SMK",
        description: "Sekolah Menengah Kejuruan",
        icon: BriefcaseBusiness,
        path: "/unit/smk",
        color: {
            bg: "bg-rose-100",
            text: "text-rose-600",
            hover: "hover:bg-rose-50",
            border: "border-rose-200",
        },
    },
];

/*** Cari berdasarkan id */
export function getUnit(id: string) {
    return units.find((unit) => unit.id === id);
}

/*** Cari berdasarkan path */
export function getUnitByPath(path: string) {
    return units.find((unit) => unit.path === path);
}