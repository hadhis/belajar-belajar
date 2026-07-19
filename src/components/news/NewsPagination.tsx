
import {
    ChevronLeft,
    ChevronRight,
    MoreHorizontal,
} from "lucide-react";

interface NewsPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    siblingCount?: number;
    className?: string;
}

type PaginationItem = number | "ellipsis-left" | "ellipsis-right";

export default function NewsPagination({
    currentPage,
    totalPages,
    onPageChange,
    siblingCount = 1,
    className = "",
}: NewsPaginationProps) {
    if (totalPages <= 1) {
        return null;
    }

    const safeCurrentPage = Math.min(
        Math.max(currentPage, 1),
        totalPages,
    );

    const createPaginationItems = (): PaginationItem[] => {
        const totalVisibleNumbers = siblingCount * 2 + 5;

        if (totalPages <= totalVisibleNumbers) {
            return Array.from(
                { length: totalPages },
                (_, index) => index + 1,
            );
        }

        const leftSibling = Math.max(
            safeCurrentPage - siblingCount,
            2,
        );

        const rightSibling = Math.min(
            safeCurrentPage + siblingCount,
            totalPages - 1,
        );

        const showLeftEllipsis = leftSibling > 2;
        const showRightEllipsis =
            rightSibling < totalPages - 1;

        const items: PaginationItem[] = [1];

        if (showLeftEllipsis) {
            items.push("ellipsis-left");
        } else {
            for (let page = 2; page < leftSibling; page++) {
                items.push(page);
            }
        }

        for (
            let page = leftSibling;
            page <= rightSibling;
            page++
        ) {
            items.push(page);
        }

        if (showRightEllipsis) {
            items.push("ellipsis-right");
        } else {
            for (
                let page = rightSibling + 1;
                page < totalPages;
                page++
            ) {
                items.push(page);
            }
        }

        items.push(totalPages);

        return items;
    };

    const paginationItems = createPaginationItems();

    const handlePageChange = (page: number) => {
        if (
            page < 1 ||
            page > totalPages ||
            page === safeCurrentPage
        ) {
            return;
        }

        onPageChange(page);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <nav
            aria-label="Navigasi halaman berita"
            className={`
                flex
                flex-col
                items-center
                justify-between
                gap-4
                rounded-3xl
                border
                border-slate-200
                bg-white
                px-4
                py-4
                shadow-sm
                sm:flex-row
                sm:px-5
                ${className}
            `}
        >
            {/* Informasi halaman */}
            <p
                className="text-sm text-slate-500"
                aria-live="polite"
            >
                Halaman{" "}
                <span className="font-semibold text-slate-800">
                    {safeCurrentPage}
                </span>{" "}
                dari{" "}
                <span className="font-semibold text-slate-800">
                    {totalPages}
                </span>
            </p>

            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-center">
                {/* Tombol sebelumnya */}
                <button
                    type="button"
                    onClick={() =>
                        handlePageChange(safeCurrentPage - 1)
                    }
                    disabled={safeCurrentPage === 1}
                    aria-label="Buka halaman sebelumnya"
                    className="
                        inline-flex
                        h-10
                        items-center
                        justify-center
                        gap-1.5
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-3
                        text-sm
                        font-semibold
                        text-slate-700
                        transition
                        hover:border-emerald-300
                        hover:bg-emerald-50
                        hover:text-emerald-700
                        focus:outline-none
                        focus:ring-4
                        focus:ring-emerald-100
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                        disabled:hover:border-slate-200
                        disabled:hover:bg-white
                        disabled:hover:text-slate-700
                    "
                >
                    <ChevronLeft size={18} />

                    <span className="hidden sm:inline">
                        Sebelumnya
                    </span>
                </button>

                {/* Nomor halaman desktop */}
                <div className="hidden items-center gap-2 sm:flex">
                    {paginationItems.map((item) => {
                        if (
                            item === "ellipsis-left" ||
                            item === "ellipsis-right"
                        ) {
                            return (
                                <span
                                    key={item}
                                    className="flex h-10 w-10 items-center justify-center text-slate-400"
                                    aria-hidden="true"
                                >
                                    <MoreHorizontal size={19} />
                                </span>
                            );
                        }

                        const isActive =
                            item === safeCurrentPage;

                        return (
                            <button
                                key={item}
                                type="button"
                                onClick={() =>
                                    handlePageChange(item)
                                }
                                aria-label={`Buka halaman ${item}`}
                                aria-current={
                                    isActive
                                        ? "page"
                                        : undefined
                                }
                                className={`
                                    flex
                                    h-10
                                    min-w-10
                                    items-center
                                    justify-center
                                    rounded-xl
                                    border
                                    px-3
                                    text-sm
                                    font-semibold
                                    transition
                                    focus:outline-none
                                    focus:ring-4
                                    focus:ring-emerald-100
                                    ${isActive
                                        ? "border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                                        : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                                    }
                                `}
                            >
                                {item}
                            </button>
                        );
                    })}
                </div>

                {/* Informasi halaman mobile */}
                <div className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 sm:hidden">
                    {safeCurrentPage} / {totalPages}
                </div>

                {/* Tombol berikutnya */}
                <button
                    type="button"
                    onClick={() =>
                        handlePageChange(safeCurrentPage + 1)
                    }
                    disabled={
                        safeCurrentPage === totalPages
                    }
                    aria-label="Buka halaman berikutnya"
                    className="
                        inline-flex
                        h-10
                        items-center
                        justify-center
                        gap-1.5
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-3
                        text-sm
                        font-semibold
                        text-slate-700
                        transition
                        hover:border-emerald-300
                        hover:bg-emerald-50
                        hover:text-emerald-700
                        focus:outline-none
                        focus:ring-4
                        focus:ring-emerald-100
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                        disabled:hover:border-slate-200
                        disabled:hover:bg-white
                        disabled:hover:text-slate-700
                    "
                >
                    <span className="hidden sm:inline">
                        Berikutnya
                    </span>

                    <ChevronRight size={18} />
                </button>
            </div>
        </nav>
    );
}