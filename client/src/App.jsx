import { useState } from "react";

import Login from "./pages/Login";
import Projects from "./pages/Projects";
import AdminDashboard from "./pages/AdminDashboard";
import MemberDashboard from "./pages/MemberDashboard";

function App() {

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [page, setPage] = useState("dashboard");

    // IF NOT LOGGED IN
    if (!token) {

        return <Login />;

    }

    return (

        <div className="min-h-screen bg-gray-100">

            {/* NAVBAR */}
            <div className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg">

                <h1 className="text-2xl font-bold">
                    Team Task Manager
                </h1>

                <div className="flex gap-4">

                    {/* DASHBOARD BUTTON */}
                    <button
                        className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg"
                        onClick={() => setPage("dashboard")}
                    >
                        Dashboard
                    </button>

                    {/* ADMIN ONLY */}
                    {

                        user?.role === "admin"

                        &&

                        <button
                            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg"
                            onClick={() => setPage("projects")}
                        >
                            Projects
                        </button>

                    }

                </div>

            </div>

            {/* PAGE RENDER */}

            {

                page === "dashboard"

                ?

                (

                    user?.role === "admin"

                    ?

                    <AdminDashboard />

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