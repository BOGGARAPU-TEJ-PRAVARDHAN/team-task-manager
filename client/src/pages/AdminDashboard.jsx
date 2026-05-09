import Dashboard from "./Dashboard";

export default function AdminDashboard() {

    return (

        <div>

            <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-8 py-6 shadow-lg mb-6">

                <h1 className="text-4xl font-bold">
                    Admin Panel
                </h1>

                <p className="mt-2 text-white/80">
                    Manage projects, create tasks, and monitor team progress.
                </p>

            </div>

            <Dashboard />

        </div>
    );
}