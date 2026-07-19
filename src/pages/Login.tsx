import {
    useState,
    useEffect,
    type ChangeEvent,
    type FormEvent,
} from "react";
// import type { User } from "../types/user";

interface LoginProps {
    onClose: () => void;
}

interface LoginForm {
    email: string;
    password: string;
}

export default function Login({ onClose }: LoginProps) {

    const [form, setForm] = useState<LoginForm>({
        email: "",
        password: "",
    });

    // Jalankan saat komponen pertama kali dimuat
    useEffect(() => {
        document.title = "Login - Yayasan Harapan";

        const savedUser = localStorage.getItem("user");

        if (savedUser) {
            // const user: User = JSON.parse(savedUser);

            // console.log("User sudah login:", user.name);
        }
    }, []);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="relative bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl">

                {/* Tombol Tutup */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500 text-2xl"
                >
                    ✕
                </button>

                <h1 className="text-3xl font-bold text-center mb-2">
                    Login Yayasan
                </h1>

                <p className="text-center text-gray-500 mb-6">
                    Silakan masuk ke sistem
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Input Email */}
                    <input
                        type="email"
                        name="email"
                        placeholder="Masukkan Email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3"
                    />

                    {/* Input Password */}
                    <input
                        type="password"
                        name="password"
                        placeholder="Masukkan Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-3"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg"
                    >
                        Login
                    </button>
                </form>

            </div>
        </div>
    );
}