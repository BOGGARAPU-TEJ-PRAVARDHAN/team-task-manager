import { useEffect, useState } from "react";
import axios from "axios";

export default function MemberDashboard() {

    const [tasks, setTasks] = useState([]);

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    // FETCH TASKS
    const fetchTasks = async () => {

        try {

            const res = await axios.get(

                "https://team-task-manager-production-7970.up.railway.apphttps://team-task-manager-production-7970.up.railway.app/api/tasks",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            // FILTER MEMBER TASKS
            const myTasks = res.data.filter(

                task =>

                    task.assignedTo?._id === user._id

            );

            setTasks(myTasks);

        } catch(err) {

            console.log(err);

        }

    };

    // UPDATE TASK STATUS
    const updateStatus = async (id, status) => {

        try {

            await axios.put(

                `https://team-task-manager-production-7970.up.railway.apphttps://team-task-manager-production-7970.up.railway.app/api/tasks/${id}`,

                {
                    status
                },

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            fetchTasks();

        } catch(err) {

            console.log(err);

        }

    };

    useEffect(() => {

        fetchTasks();

    }, []);

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold text-gray-800">
                        Member Dashboard
                    </h1>

                    <p className="text-gray-500 mt-1">
                        View and update your assigned tasks
                    </p>

                </div>

                <button
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl"
                    onClick={() => {

                        localStorage.removeItem("token");
                        localStorage.removeItem("user");

                        window.location.reload();

                    }}
                >
                    Logout
                </button>

            </div>

            {/* TASKS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {

                    tasks.map((task) => (

                        <div
                            key={task._id}
                            className="bg-white rounded-2xl shadow-lg p-6"
                        >

                            <h2 className="text-2xl font-bold mb-2 text-gray-800">
                                {task.title}
                            </h2>

                            <p className="text-gray-500 mb-4">
                                {task.description}
                            </p>

                            <p className="mb-3">

                                <span className="font-semibold">
                                    Status:
                                </span>

                                <span className="ml-2 text-indigo-600">
                                    {task.status}
                                </span>

                            </p>

                            <p className="mb-4">

                                <span className="font-semibold">
                                    Due Date:
                                </span>

                                <span className="ml-2 text-gray-700">

                                    {

                                        task.dueDate

                                        ?

                                        new Date(
                                            task.dueDate
                                        ).toLocaleDateString()

                                        :

                                        "No Due Date"

                                    }

                                </span>

                            </p>

                            {/* STATUS UPDATE */}
                            <select
                                className="border border-gray-300 p-3 rounded-xl w-full"
                                value={task.status}
                                onChange={(e) =>

                                    updateStatus(
                                        task._id,
                                        e.target.value
                                    )

                                }
                            >

                                <option value="Todo">
                                    Todo
                                </option>

                                <option value="In Progress">
                                    In Progress
                                </option>

                                <option value="Done">
                                    Done
                                </option>

                            </select>

                        </div>

                    ))

                }

            </div>

        </div>

    );
}