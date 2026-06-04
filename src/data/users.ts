import type { User } from "../types/user";
export const users: User[] = [
    {
        id: 1,
        name: "Administrator",
        email: "admin@yayasanharapan.org",
        password: "Admin123!",
        role: "admin" as const,
    },
    {
        id: 2,
        name: "Ahmad Fauzi",
        email: "pengurus@yayasanharapan.org",
        password: "Pengurus123!",
        role: "pengurus" as const,
    },
    {
        id: 3,
        name: "Siti Rahma",
        email: "bendahara@yayasanharapan.org",
        password: "Bendahara123!",
        role: "bendahara" as const,
    },
];