import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [selectedProject, setSelectedProject] = useState("");
    const [assignedUser, setAssignedUser] = useState("");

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

            setTasks(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    // FETCH PROJECTS
    const fetchProjects = async () => {

        try {

            const res = await axios.get(

                "https://team-task-manager-production-7970.up.railway.apphttps://team-task-manager-production-7970.up.railway.app/api/projects",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setProjects(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    // FETCH USERS
    const fetchUsers = async () => {

        try {

            const res = await axios.get(

                "https://team-task-manager-production-7970.up.railway.apphttps://team-task-manager-production-7970.up.railway.app/api/users",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setUsers(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    // CREATE TASK
    const createTask = async () => {

        try {

            await axios.post(

                "https://team-task-manager-production-7970.up.railway.apphttps://team-task-manager-production-7970.up.railway.app/api/tasks",

                {
                    title,
                    description,
                    project: selectedProject,
                    assignedTo: assignedUser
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
            setSelectedProject("");
            setAssignedUser("");

            fetchTasks();

        } catch (err) {

            console.log(err);

            alert("Task creation failed");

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

        } catch (err) {

            console.log(err);

        }

    };

    useEffect(() => {

        fetchTasks();
        fetchProjects();
        fetchUsers();

    }, []);

    // STATS
    const completedTasks = tasks.filter(
        task => task.status === "Done"
    ).length;

    const pendingTasks = tasks.filter(
        task => task.status !== "Done"
    ).length;

    const overdueTasks = tasks.filter(task => {

        return (

            task.status !== "Done"

            &&

            task.dueDate

            &&

            new Date(task.dueDate) < new Date()

        );

    }).length;

    return (

        <div className="p-8 bg-gray-100 min-h-screen">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold text-gray-800">
                        Dashboard
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage tasks and projects efficiently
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

            {/* STATS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <h2 className="text-gray-500 text-lg">
                        Total Tasks
                    </h2>

                    <p className="text-5xl font-bold mt-3 text-indigo-600">
                        {tasks.length}
                    </p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <h2 className="text-gray-500 text-lg">
                        Completed
                    </h2>

                    <p className="text-5xl font-bold mt-3 text-green-500">
                        {completedTasks}
                    </p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <h2 className="text-gray-500 text-lg">
                        Pending
                    </h2>

                    <p className="text-5xl font-bold mt-3 text-yellow-500">
                        {pendingTasks}
                    </p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">

                    <h2 className="text-gray-500 text-lg">
                        Overdue
                    </h2>

                    <p className="text-5xl font-bold mt-3 text-red-500">
                        {overdueTasks}
                    </p>

                </div>

            </div>

            {/* CREATE TASK */}
            {

                user?.role === "admin"

                &&

                <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

                    <h2 className="text-2xl font-bold mb-6 text-gray-800">
                        Create Task
                    </h2>

                    <div className="grid md:grid-cols-3 gap-4">

                        {/* TASK TITLE */}
                        <input
                            type="text"
                            placeholder="Task Title"
                            className="border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        {/* PROJECT SELECT */}
                        <select
                            className="border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                            value={selectedProject}
                            onChange={(e) =>
                                setSelectedProject(e.target.value)
                            }
                        >

                            <option value="">
                                Select Project
                            </option>

                            {

                                projects.map((project) => (

                                    <option
                                        key={project._id}
                                        value={project._id}
                                    >
                                        {project.title}
                                    </option>

                                ))

                            }

                        </select>

                        {/* ASSIGN MEMBER */}
                        <select
                            className="border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                            value={assignedUser}
                            onChange={(e) =>
                                setAssignedUser(e.target.value)
                            }
                        >

                            <option value="">
                                Assign Member
                            </option>

                            {

                                users
                                .filter(user => user.role === "member")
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

                    </div>

                    {/* DESCRIPTION */}
                    <textarea
                        placeholder="Task Description"
                        className="border border-gray-300 w-full mt-4 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    {/* BUTTON */}
                    <button
                        className="bg-gradient-to-r from-indigo-600 to-blue-500 hover:opacity-90 text-white px-8 py-4 rounded-xl mt-6"
                        onClick={createTask}
                    >
                        Create Task
                    </button>

                </div>

            }

            {/* TASK CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {

                    tasks.map((task) => (

                        <div
                            key={task._id}
                            className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition"
                        >

                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                {task.title}
                            </h2>

                            <p className="text-gray-500 mb-4">
                                {task.description}
                            </p>

                            <div className="space-y-2 mb-4">

                                <p>

                                    <span className="font-semibold">
                                        Status:
                                    </span>

                                    <span className="ml-2 text-indigo-600">
                                        {task.status}
                                    </span>

                                </p>

                                <p>

                                    <span className="font-semibold">
                                        Project:
                                    </span>

                                    <span className="ml-2 text-gray-700">
                                        {task.project?.title || "No Project"}
                                    </span>

                                </p>

                                <p>

                                    <span className="font-semibold">
                                        Assigned To:
                                    </span>

                                    <span className="ml-2 text-gray-700">
                                        {task.assignedTo?.name || "Not Assigned"}
                                    </span>

                                </p>

                                <p>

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

                            </div>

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