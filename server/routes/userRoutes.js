const express = require("express");

const User = require("../models/User");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// GET ALL USERS
router.get("/", authMiddleware, async (req, res) => {

    try {

        const users = await User.find(
            {},
            "name email role"
        );

        res.json(users);

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});

module.exports = router;