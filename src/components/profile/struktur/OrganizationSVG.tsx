const VIEW_WIDTH = 1400;
const VIEW_HEIGHT = 1500;

const PERSON_CARD_WIDTH = 340;
const PERSON_CARD_HEIGHT = 136;

const DEPARTMENT_CARD_WIDTH = 230;
const DEPARTMENT_CARD_HEIGHT = 300;

const BOARD_CARD_WIDTH = 880;

const CENTER_X = VIEW_WIDTH / 2;

const POS = {
    chairman: {
        x: CENTER_X - PERSON_CARD_WIDTH / 2,
        y: 25,
    },
    vice: {
        x: 150,
        y: 430,
    },
    secretary: {
        x: CENTER_X - PERSON_CARD_WIDTH / 2,
        y: 430,
    },
    treasurer: {
        x: VIEW_WIDTH - 150 - PERSON_CARD_WIDTH,
        y: 430,
    },
    departments: {
        y: 800,
        items: [
            { x: 40 },
            { x: 320 },
            { x: 585 },
            { x: 850 },
            { x: 1130 },
        ],
    },
    board: {
        x: CENTER_X - BOARD_CARD_WIDTH / 2,
        y: 1120,
    },
};

export default function OrganizationSVG() {
    const chairmanCenterX = POS.chairman.x + PERSON_CARD_WIDTH / 2;
    const chairmanBottomY = POS.chairman.y + PERSON_CARD_HEIGHT;

    const secondRowTopY = POS.secretary.y;
    const secondRowCenterY = POS.secretary.y + PERSON_CARD_HEIGHT / 2;
    const secondRowBottomY = POS.secretary.y + PERSON_CARD_HEIGHT;

    const viceCenterX = POS.vice.x + PERSON_CARD_WIDTH / 2;
    const secretaryCenterX = POS.secretary.x + PERSON_CARD_WIDTH / 2;
    const treasurerCenterX = POS.treasurer.x + PERSON_CARD_WIDTH / 2;

    const upperHorizontalY = chairmanBottomY + 55;

    const departmentTopY = POS.departments.y;
    const departmentHorizontalY = secondRowBottomY + 90;

    const departmentCenters = POS.departments.items.map((item) => {
        return item.x + DEPARTMENT_CARD_WIDTH / 2;
    });

    const boardTopY = POS.board.y;
    const boardCenterX = POS.board.x + BOARD_CARD_WIDTH / 2;
    const boardHorizontalY = departmentTopY + DEPARTMENT_CARD_HEIGHT + 95;

    return (
        <svg
            className="pointer-events-none absolute inset-0 z-0"
            width={VIEW_WIDTH}
            height={VIEW_HEIGHT}
            viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
            fill="none"
        >
            {/* Ketua ke garis horizontal atas */}
            <line
                x1={chairmanCenterX}
                y1={chairmanBottomY}
                x2={chairmanCenterX}
                y2={upperHorizontalY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis horizontal atas */}
            <line
                x1={viceCenterX}
                y1={upperHorizontalY}
                x2={treasurerCenterX}
                y2={upperHorizontalY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis turun ke Wakil */}
            <line
                x1={viceCenterX}
                y1={upperHorizontalY}
                x2={viceCenterX}
                y2={secondRowTopY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis turun ke Sekretaris */}
            <line
                x1={secretaryCenterX}
                y1={upperHorizontalY}
                x2={secretaryCenterX}
                y2={secondRowTopY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis turun ke Bendahara */}
            <line
                x1={treasurerCenterX}
                y1={upperHorizontalY}
                x2={treasurerCenterX}
                y2={secondRowTopY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Titik atas */}
            {[chairmanCenterX, viceCenterX, secretaryCenterX, treasurerCenterX].map(
                (x, index) => (
                    <circle
                        key={`top-dot-${index}`}
                        cx={x}
                        cy={upperHorizontalY}
                        r={7}
                        fill="#047857"
                        stroke="white"
                        strokeWidth="3"
                    />
                )
            )}

            {/* Sekretaris turun ke bidang */}
            <line
                x1={secretaryCenterX}
                y1={secondRowBottomY}
                x2={secretaryCenterX}
                y2={departmentHorizontalY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis horizontal bidang */}
            <line
                x1={departmentCenters[0]}
                y1={departmentHorizontalY}
                x2={departmentCenters[4]}
                y2={departmentHorizontalY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis turun ke lima bidang */}
            {departmentCenters.map((x, index) => (
                <g key={`department-line-${index}`}>
                    <line
                        x1={x}
                        y1={departmentHorizontalY}
                        x2={x}
                        y2={departmentTopY}
                        stroke="#047857"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />

                    <circle
                        cx={x}
                        cy={departmentHorizontalY}
                        r={7}
                        fill="#047857"
                        stroke="white"
                        strokeWidth="3"
                    />
                </g>
            ))}

            {/* Garis dari bidang tengah ke Dewan Pembina */}
            <line
                x1={secretaryCenterX}
                y1={departmentTopY + DEPARTMENT_CARD_HEIGHT}
                x2={secretaryCenterX}
                y2={boardHorizontalY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis horizontal ke Dewan Pembina */}
            <line
                x1={POS.board.x + 80}
                y1={boardHorizontalY}
                x2={POS.board.x + BOARD_CARD_WIDTH - 80}
                y2={boardHorizontalY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Garis turun ke Dewan Pembina */}
            <line
                x1={boardCenterX}
                y1={boardHorizontalY}
                x2={boardCenterX}
                y2={boardTopY}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
            />

            {/* Titik Dewan Pembina */}
            <circle
                cx={boardCenterX}
                cy={boardHorizontalY}
                r={7}
                fill="#047857"
                stroke="white"
                strokeWidth="3"
            />
        </svg>
    );
}