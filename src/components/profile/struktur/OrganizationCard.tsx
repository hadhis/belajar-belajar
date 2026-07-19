import React from "react";

export interface OrganizationCardProps {
    name: string;
    position: string;
    period?: string;
    image?: string;

    width?: number;
    height?: number;

    className?: string;
}

const OrganizationCard: React.FC<OrganizationCardProps> = ({
    name,
    position,
    period,
    image,
    width = 260,
    height = 130,
    className = "",
}) => {
    return (
        <div
            className={`
                relative
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-lg
                hover:shadow-xl
                transition-all
                duration-300
                overflow-hidden
                ${className}
            `}
            style={{
                width,
                minHeight: height,
            }}
        >
            {/* Header */}
            <div className="h-2 w-full bg-gradient-to-r from-emerald-600 via-green-500 to-lime-500" />

            <div className="p-5 flex gap-4 items-center">
                {/* Avatar */}
                <div className="flex-shrink-0">
                    {image ? (
                        <img
                            src={image}
                            alt={name}
                            className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
                        />
                    ) : (
                        <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center">
                            <span className="text-2xl font-bold text-emerald-700">
                                {name.charAt(0)}
                            </span>
                        </div>
                    )}
                </div>

                {/* Text */}
                <div className="flex-1">
                    <h3 className="text-base font-bold text-slate-800 leading-tight">
                        {name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-emerald-700">
                        {position}
                    </p>

                    {period && (
                        <div className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            {period}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrganizationCard;