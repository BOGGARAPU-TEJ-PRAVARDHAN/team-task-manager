import { useState } from "react";
import axios from "axios";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await axios.post(
                "https://team-task-manager-production-7970.up.railway.app/api/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            window.location.reload();

        } catch (err) {

            console.log(err);

            alert(
                err?.response?.data?.message ||
                "Login Failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-r from-blue-900 to-cyan-700 flex items-center justify-center p-6">

            <form
                onSubmit={handleLogin}
                className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-10"
            >

                <h1 className="text-5xl font-bold text-center mb-6">
                    Team Task Manager
                </h1>

                <p className="text-center text-gray-500 mb-10">
                    Login to manage projects and tasks
                </p>

                <div className="space-y-6">

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        className="w-full border-2 border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        className="w-full border-2 border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-xl transition"
                    >
                        {
                            loading
                            ? "Logging in..."
                            : "Login"
                        }
                    </button>

                </div>

                <div className="mt-8 bg-gray-100 rounded-2xl p-5 text-lg">

                    <h2 className="font-bold mb-3">
                        Demo Accounts
                    </h2>

                    <p>
                        Admin: admin@gmail.com
                    </p>

                    <p>
                        Member: member@gmail.com
                    </p>

                    <p>
                        Password: 123456
                    </p>

                </div>

            </form>

        </div>
    );
}