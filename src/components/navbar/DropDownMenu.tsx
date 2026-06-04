import NavItem from "./ItemNav";


type DropdownMenuProps = {
    title: string;
    items: string[];
};

const DropdownMenu: React.FC<DropdownMenuProps> = ({
    title,
    items,
}) => {
    return (
        <div className="relative group">

            {/* Parent */}
            <button className="font-medium hover:text-green-700 transition">
                {title}
            </button>

            {/* Child */}
            <div className="absolute hidden group-hover:flex flex-col bg-white shadow-xl rounded-xl mt-4 min-width-420px p-4 gap-3 z-50">

                {items.map((item, index) => (
                    <NavItem
                        key={index}
                        title={item}
                    />
                ))}

            </div>

        </div>
    );
};

export default DropdownMenu;