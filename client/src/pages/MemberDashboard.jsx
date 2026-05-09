import { useEffect, useState } from "react";
import axios from "axios";

export default function MemberDashboard() {

    const [tasks, setTasks] = useState([]);

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const fetchTasks = async () => {

        try {

            const res = await axios.get(
                "https://team-task-manager-production-7970.up.railway.app/api/tasks",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const myTasks = res.data.filter(
                task =>
                    task.assignedTo?._id === user._id
            );

            setTasks(myTasks);

        } catch(err) {

            console.log(err);

        }

    };

    useEffect(() => {

        fetchTasks();

    }, []);

    const updateStatus = async (id, status) => {

        try {

            await axios.put(
                `https://team-task-manager-production-7970.up.railway.app/api/tasks/${id}`,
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

    return (

        <div className="p-10">

            <h1 className="text-4xl font-bold mb-2">
                Member Dashboard
            </h1>

            <p className="text-gray-600 mb-8">
                View and update your assigned tasks
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {
                    tasks.map((task) => (

                        <div
                            key={task._id}
                            className="bg-white p-6 rounded-3xl shadow-xl"
                        >

                            <h2 className="text-2xl font-bold mb-2">
                                {task.title}
                            </h2>

                            <p className="text-gray-600 mb-4">
                                {task.description}
                            </p>

                            <p className="mb-2">
                                Status:
                                {" "}
                                <span className="font-semibold">
                                    {task.status}
                                </span>
                            </p>

                            <p className="mb-4">
                                Due:
                                {" "}
                                {
                                    new Date(
                                        task.dueDate
                                    ).toLocaleDateString()
                                }
                            </p>

                            <select
                                className="border p-3 rounded-xl w-full"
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

                                <option value="Completed">
                                    Completed
                                </option>

                            </select>

                        </div>

                    ))
                }

            </div>

        </div>

    );
}