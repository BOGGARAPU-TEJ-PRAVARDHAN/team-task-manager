import { useState } from "react";
import axios from "axios";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {

        try {

            setLoading(true);

            const res = await axios.post(

                "https://team-task-manager-production-7970.up.railway.apphttps://team-task-manager-production-7970.up.railway.app/api/auth/login",

                {
                    email,
                    password
                }

            );

            console.log(res.data);

            // SAVE TOKEN
            localStorage.setItem(
                "token",
                res.data.token
            );

            // SAVE USER
            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            alert("Login Successful");

            // REFRESH APP
            window.location.reload();

        } catch(err) {

            console.log(err);

            alert(

                err?.response?.data?.message

                ||

                "Login Failed"

            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-blue-600 to-cyan-500 px-4">

            <div className="bg-white/95 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-full max-w-md">

                {/* TITLE */}
                <div className="text-center mb-8">

                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        Team Task Manager
                    </h1>

                    <p className="text-gray-500">
                        Login to manage projects and tasks
                    </p>

                </div>

                {/* EMAIL */}
                <input
                    type="email"
                    placeholder="Enter Email"
                    className="border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none w-full p-4 mb-4 rounded-xl"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                {/* PASSWORD */}
                <input
                    type="password"
                    placeholder="Enter Password"
                    className="border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none w-full p-4 mb-6 rounded-xl"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                {/* BUTTON */}
                <button
                    className="bg-gradient-to-r from-indigo-600 to-blue-500 hover:opacity-90 text-white w-full py-4 rounded-xl font-semibold text-lg transition"
                    onClick={handleLogin}
                    disabled={loading}
                >

                    {

                        loading

                        ?

                        "Logging in..."

                        :

                        "Login"

                    }

                </button>

                {/* DEMO */}
                <div className="mt-6 bg-gray-100 p-4 rounded-xl">

                    <p className="text-sm text-gray-600 mb-2 font-semibold">
                        Demo Accounts
                    </p>

                    <div className="text-sm space-y-1">

                        <p>
                            Admin:
                            admin@gmail.com
                        </p>

                        <p>
                            Member:
                            member@gmail.com
                        </p>

                        <p>
                            Password:
                            123456
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );
}