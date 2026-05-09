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

        } catch (err) {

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

        } catch (err) {

            console.log(err);

            alert("Error Updating Task");

        }
    };

    return (

        <div className="p-10">

            <div className="flex justify-between items-center mb-10">

                <div>

                    <h1 className="text-5xl font-bold">
                        Member Dashboard
                    </h1>

                    <p className="text-gray-600 mt-3 text-xl">
                        View and update assigned tasks
                    </p>

                </div>

            </div>

            <div className="grid gap-6">

                {
                    tasks.length === 0

                    ?

                    (

                        <div className="bg-white p-10 rounded-3xl shadow text-center">

                            <h2 className="text-3xl font-bold text-gray-500">
                                No Tasks Assigned
                            </h2>

                        </div>
                    )

                    :

                    tasks.map((task) => (

                        <div
                            key={task._id}
                            className="bg-white p-8 rounded-3xl shadow-lg"
                        >

                            <div className="flex justify-between items-start">

                                <div>

                                    <h2 className="text-3xl font-bold">
                                        {task.title}
                                    </h2>

                                    <p className="text-gray-600 mt-4">
                                        {task.description}
                                    </p>

                                    <p className="mt-4 text-lg">
                                        Status:
                                        {" "}
                                        <span className="font-bold">
                                            {task.status}
                                        </span>
                                    </p>

                                </div>

                                <select
                                    value={task.status}
                                    onChange={(e) =>
                                        updateStatus(
                                            task._id,
                                            e.target.value
                                        )
                                    }
                                    className="border-2 border-gray-300 rounded-xl px-4 py-3"
                                >

                                    <option value="Pending">
                                        Pending
                                    </option>

                                    <option value="In Progress">
                                        In Progress
                                    </option>

                                    <option value="Completed">
                                        Completed
                                    </option>

                                </select>

                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}