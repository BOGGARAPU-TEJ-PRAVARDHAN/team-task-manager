import { useEffect, useState } from "react";
import axios from "axios";

export default function Projects() {

    const [projects, setProjects] = useState([]);

    const [title, setTitle] = useState("");

    const [description, setDescription] = useState("");

    const token = localStorage.getItem("token");

    const fetchProjects = async () => {

        try {

            const res = await axios.get(
                "https://team-task-manager-production-7970.up.railway.app/api/projects",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProjects(res.data);

        } catch(err) {

            console.log(err);

        }

    };

    useEffect(() => {

        fetchProjects();

    }, []);

    const createProject = async () => {

        try {

            await axios.post(
                "https://team-task-manager-production-7970.up.railway.app/api/projects",
                {
                    title,
                    description
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTitle("");
            setDescription("");

            fetchProjects();

        } catch(err) {

            console.log(err);

        }

    };

    return (

        <div className="p-8">

            <h1 className="text-3xl font-bold mb-6">
                Projects
            </h1>

            <div className="bg-white p-6 rounded-2xl shadow mb-8">

                <input
                    type="text"
                    placeholder="Project Title"
                    className="border p-3 rounded-xl w-full mb-4"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                />

                <textarea
                    placeholder="Project Description"
                    className="border p-3 rounded-xl w-full mb-4"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                />

                <button
                    className="bg-blue-700 text-white px-6 py-3 rounded-xl"
                    onClick={createProject}
                >
                    Create Project
                </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {
                    projects.map((project) => (

                        <div
                            key={project._id}
                            className="bg-white p-6 rounded-2xl shadow"
                        >

                            <h2 className="text-2xl font-bold mb-2">
                                {project.title}
                            </h2>

                            <p className="text-gray-600">
                                {project.description}
                            </p>

                        </div>

                    ))
                }

            </div>

        </div>

    );
}