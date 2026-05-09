import { useState } from "react";
import axios from "axios";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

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

            alert("Login Successful");

            window.location.reload();

        } catch(err) {

            console.log(err);

            alert(
                err.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-900 to-cyan-700">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-[400px]">

                <h1 className="text-4xl font-bold text-center mb-3">
                    Team Task Manager
                </h1>

                <p className="text-gray-500 text-center mb-8">
                    Login to manage projects and tasks
                </p>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border p-4 rounded-xl mb-5 outline-none focus:ring-2 focus:ring-blue-500"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border p-4 rounded-xl mb-6 outline-none focus:ring-2 focus:ring-blue-500"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white p-4 rounded-xl text-lg font-semibold transition"
                    onClick={handleLogin}
                >
                    Login
                </button>

                <div className="bg-gray-100 mt-8 p-4 rounded-xl text-sm">

                    <h2 className="font-bold mb-2">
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

            </div>

        </div>

    );
}