import { useState } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import MemberDashboard from "./pages/MemberDashboard";

function App() {

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [page, setPage] = useState("dashboard");

    if (!token) {

        return <Login />;

    }

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.reload();
    };

    return (

        <div className="min-h-screen bg-gray-100">

            <div className="bg-black text-white px-8 py-5 flex justify-between items-center">

                <h1 className="text-3xl font-bold">
                    Team Task Manager
                </h1>

                <div className="flex gap-4">

                    <button
                        onClick={() =>
                            setPage("dashboard")
                        }
                        className="bg-white/20 hover:bg-white/30 px-5 py-2 rounded-xl"
                    >
                        Dashboard
                    </button>

                    {
                        user?.role === "admin" && (

                            <button
                                onClick={() =>
                                    setPage("projects")
                                }
                                className="bg-white/20 hover:bg-white/30 px-5 py-2 rounded-xl"
                            >
                                Projects
                            </button>
                        )
                    }

                    <button
                        onClick={logout}
                        className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl"
                    >
                        Logout
                    </button>

                </div>

            </div>

            {
                page === "dashboard"

                ?

                (
                    user?.role === "admin"

                    ?

                    <Dashboard />

                    :

                    <MemberDashboard />
                )

                :

                <Projects />
            }

        </div>
    );
}

export default App;