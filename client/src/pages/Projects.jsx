import { useEffect, useState } from "react";
import axios from "axios";

export default function Projects() {

    const [projects, setProjects] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const token = localStorage.getItem("token");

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

        } catch(err) {

            console.log(err);

        }

    };

    // CREATE PROJECT
    const createProject = async () => {

        try {

            await axios.post(

                "https://team-task-manager-production-7970.up.railway.apphttps://team-task-manager-production-7970.up.railway.app/api/projects",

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

            alert("Project Created");

            setTitle("");
            setDescription("");

            fetchProjects();

        } catch(err) {

            console.log(err);

            alert("Project creation failed");

        }

    };

    useEffect(() => {

        fetchProjects();

    }, []);

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-4xl font-bold mb-8">
                Projects
            </h1>

            {/* CREATE PROJECT */}
            <div className="bg-white p-6 rounded shadow mb-8">

                <h2 className="text-2xl font-bold mb-4">
                    Create Project
                </h2>

                <input
                    type="text"
                    placeholder="Project Title"
                    className="border w-full p-3 mb-4 rounded"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Project Description"
                    className="border w-full p-3 mb-4 rounded"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button
                    className="bg-green-500 text-white px-6 py-3 rounded"
                    onClick={createProject}
                >
                    Create Project
                </button>

            </div>

            {/* PROJECT LIST */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {

                    projects.map((project) => (

                        <div
                            key={project._id}
                            className="bg-white p-6 rounded shadow"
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