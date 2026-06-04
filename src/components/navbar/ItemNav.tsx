type NavItemProps = {
    title: string;
    href?: string;
};

const NavItem: React.FC<NavItemProps> = ({
    title,
    href = "#",
}) => {
    return (
        <a
            href={href}
            className="hover:text-green-700 transition font-medium"
        >
            {title}
        </a>
    );
};

export default NavItem;