type MobileButtonProps = {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const MobileButton: React.FC<MobileButtonProps> = ({
    isOpen,
    setIsOpen,
}) => {
    return (
        <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl text-green-800"
        >
            ☰
        </button>
    );
};

export default MobileButton;