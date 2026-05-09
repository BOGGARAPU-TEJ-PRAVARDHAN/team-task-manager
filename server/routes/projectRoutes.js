const express = require("express");

const Project = require("../models/Project");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE PROJECT
router.post("/", authMiddleware, async (req, res) => {

    try {

        const { title, description } = req.body;

        const project = await Project.create({

            title,
            description,

            admin: req.user.id,

            members: [req.user.id]

        });

        res.status(201).json({
            message: "Project created",
            project
        });

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// GET ALL PROJECTS
router.get("/", authMiddleware, async (req, res) => {

    try {

        const projects = await Project.find()
        .populate("members", "name email");

        res.json(projects);

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});

module.exports = router;