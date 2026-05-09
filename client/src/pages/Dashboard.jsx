import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [assignedUser, setAssignedUser] = useState("");
    const [project, setProject] = useState("");

    const token = localStorage.getItem("token");

    const fetchData = async () => {

        try {

            const headers = {
                Authorization: `Bearer ${token}`
            };

            const taskRes = await axios.get(
                "https://team-task-manager-production-7970.up.railway.app/api/tasks",
                { headers }
            );

            const projectRes = await axios.get(
                "https://team-task-manager-production-7970.up.railway.app/api/projects",
                { headers }
            );

            const userRes = await axios.get(
                "https://team-task-manager-production-7970.up.railway.app/api/users",
                { headers }
            );

            setTasks(taskRes.data);
            setProjects(projectRes.data);
            setUsers(userRes.data);

        } catch (err) {

            console.log(err);

        }
    };

    useEffect(() => {

        fetchData();

    }, []);

    const createTask = async () => {

        try {

            await axios.post(
                "https://team-task-manager-production-7970.up.railway.app/api/tasks",
                {
                    title,
                    description,
                    assignedTo: assignedUser,
                    project
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Task Created");

            setTitle("");
            setDescription("");
            setAssignedUser("");
            setProject("");

            fetchData();

        } catch (err) {

            console.log(err);

            alert("Error creating task");

        }
    };

    return (

        <div className="p-10">

            <h1 className="text-5xl font-bold mb-10">
                Admin Dashboard
            </h1>

            <div className="bg-white p-8 rounded-3xl shadow-lg mb-10">

                <h2 className="text-3xl font-bold mb-6">
                    Create Task
                </h2>

                <div className="grid md:grid-cols-2 gap-6">

                    <input
                        type="text"
                        placeholder="Task Title"
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                        className="border-2 border-gray-300 p-4 rounded-xl"
                    />

                    <input
                        type="text"
                        placeholder="Task Description"
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                        className="border-2 border-gray-300 p-4 rounded-xl"
                    />

                    <select
                        value={assignedUser}
                        onChange={(e) =>
                            setAssignedUser(e.target.value)
                        }
                        className="border-2 border-gray-300 p-4 rounded-xl"
                    >

                        <option value="">
                            Assign Member
                        </option>

                        {
                            users
                            .filter(user =>
                                user.role === "member"
                            )
                            .map((user) => (

                                <option
                                    key={user._id}
                                    value={user._id}
                                >
                                    {user.name}
                                </option>
                            ))
                        }

                    </select>

                    <select
                        value={project}
                        onChange={(e) =>
                            setProject(e.target.value)
                        }
                        className="border-2 border-gray-300 p-4 rounded-xl"
                    >

                        <option value="">
                            Select Project
                        </option>

                        {
                            projects.map((proj) => (

                                <option
                                    key={proj._id}
                                    value={proj._id}
                                >
                                    {proj.name}
                                </option>
                            ))
                        }

                    </select>

                </div>

                <button
                    onClick={createTask}
                    className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-xl"
                >
                    Create Task
                </button>

            </div>

            <div className="grid gap-6">

                {
                    tasks.map((task) => (

                        <div
                            key={task._id}
                            className="bg-white p-6 rounded-2xl shadow"
                        >

                            <h2 className="text-2xl font-bold">
                                {task.title}
                            </h2>

                            <p className="text-gray-600 mt-2">
                                {task.description}
                            </p>

                            <p className="mt-4">
                                Assigned To:
                                {" "}
                                {task.assignedTo?.name}
                            </p>

                            <p>
                                Status:
                                {" "}
                                {task.status}
                            </p>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}