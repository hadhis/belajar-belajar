const Logo: React.FC = () => {
    return (
        <div className="flex items-center gap-3">
            <div className="bg-green-700 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                NW
            </div>

            <div>
                <h1 className="font-bold text-green-800 text-lg">
                    Pontren AL Ikhlas NW Bagik Payung
                </h1>

                <p className="text-xs text-gray-500">
                    Pokoknya NW Pokok NW Iman dan Taqwa
                </p>
            </div>
        </div>
    );
};

export default Logo;