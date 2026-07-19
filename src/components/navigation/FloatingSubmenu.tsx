
import { ArrowRight, Building2, X } from "lucide-react";
import { NavLink } from "react-router-dom";

export interface FloatingSubmenuItem {
    id: number;
    label: string;
    description: string;
    href: string;
}

interface FloatingSubmenuProps {
    isOpen: boolean;
    items: FloatingSubmenuItem[];
    onClose: () => void;
    title?: string;
    position?: "right" | "left";
}

export default function FloatingSubmenu({
    isOpen,
    items,
    onClose,
    title = "Pilih Madrasah",
    position = "right",
}: FloatingSubmenuProps) {
    return (
        <div
            role="menu"
            aria-hidden={!isOpen}
            className={`
                absolute
                top-0
                z-index: 70
                w-[320px]
                transition-all
                duration-200
                ${position === "right"
                    ? "left-full pl-3"
                    : "right-full pr-3"
                }
                ${isOpen
                    ? "visible translate-x-0 opacity-100"
                    : position === "right"
                        ? "pointer-events-none invisible -translate-x-2 opacity-0"
                        : "pointer-events-none invisible translate-x-2 opacity-0"
                }
            `}
        >
            <div className="overflow-visible rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/15">
                {/* Header */}
                <div className="relative overflow-hidden bg-linear-to-br from-emerald-950 via-emerald-900 to-green-800 px-5 py-5">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-[0.08]"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                            backgroundSize: "22px 22px",
                        }}
                    />

                    <div
                        aria-hidden="true"
                        className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-amber-300/20 blur-3xl"
                    />

                    <div className="relative flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-300 backdrop-blur">
                                <Building2 className="h-5 w-5" />
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                                    MI NW
                                </p>

                                <h3 className="mt-1 text-base font-black text-white">
                                    {title}
                                </h3>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Tutup submenu"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Daftar submenu */}
                <div className="space-y-2 p-3">
                    {items.map((item, index) => (
                        <NavLink
                            key={item.id}
                            to={item.href}
                            role="menuitem"
                            onClick={onClose}
                            className={({ isActive }) => `
                                group
                                relative
                                flex
                                items-start
                                gap-3
                                overflow-hidden
                                rounded-2xl
                                border
                                p-4
                                transition-all
                                duration-200
                                ${isActive
                                    ? "border-emerald-200 bg-emerald-50"
                                    : "border-transparent bg-white hover:border-slate-200 hover:bg-slate-50"
                                }
                            `}
                        >
                            {({ isActive }) => (
                                <>
                                    <div
                                        className={`
                                            flex
                                            h-11
                                            w-11
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-xl
                                            text-sm
                                            font-black
                                            transition
                                            ${isActive
                                                ? "bg-emerald-700 text-white"
                                                : "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100"
                                            }
                                        `}
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-start justify-between gap-3">
                                            <h4
                                                className={`
                                                    text-sm
                                                    font-black
                                                    leading-5
                                                    ${isActive
                                                        ? "text-emerald-800"
                                                        : "text-slate-900 group-hover:text-emerald-700"
                                                    }
                                                `}
                                            >
                                                {item.label}
                                            </h4>

                                            <ArrowRight
                                                className={`
                                                    mt-0.5
                                                    h-4
                                                    w-4
                                                    shrink-0
                                                    transition-transform
                                                    group-hover:translate-x-1
                                                    ${isActive
                                                        ? "text-emerald-700"
                                                        : "text-slate-400"
                                                    }
                                                `}
                                            />
                                        </div>

                                        <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-slate-500">
                                            {item.description}
                                        </p>
                                    </div>
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>

                {/* Footer */}
                <div className="border-t border-slate-100 bg-slate-50 px-5 py-3">
                    <p className="text-center text-[11px] leading-5 text-slate-500">
                        Pilih unit madrasah untuk melihat profil, guru,
                        fasilitas, prestasi, dan informasi PPDB.
                    </p>
                </div>
            </div>
        </div>
    );
}