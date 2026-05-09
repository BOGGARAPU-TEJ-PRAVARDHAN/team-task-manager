const express = require("express");

const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// CREATE TASK
router.post("/", authMiddleware, async (req, res) => {

    try {

        const {
            title,
            description,
            project,
            assignedTo,
            dueDate
        } = req.body;

        const task = await Task.create({

            title,
            description,
            project,
            assignedTo,
            dueDate

        });

        res.status(201).json({
            message: "Task created",
            task
        });

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// GET ALL TASKS
router.get("/", authMiddleware, async (req, res) => {

    try {

        const tasks = await Task.find()
        .populate("assignedTo", "name email")
        .populate("project", "title");

        res.json(tasks);

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});


// UPDATE TASK STATUS
router.put("/:id", authMiddleware, async (req, res) => {

    try {

        const updatedTask = await Task.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.json({
            message: "Task updated",
            updatedTask
        });

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});

module.exports = router;