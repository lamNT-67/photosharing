const express = require("express");
const mongoose = require("mongoose");
const User = require("../db/userModel");

const router = express.Router();

/* ================= GET /user/list ================= */
router.get("/list", async (req, res) => {
  try {
    const users = await User.find({}, { first_name: 1, last_name: 1 }).lean();
    res.status(200).json(users);
  } catch (err) {
    console.error("GET /user/list error:", err);
    res.status(500).send("Server error");
  }
});

/* ================= GET /user/:id ================= */
router.get("/:id", async (req, res) => {
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send("Invalid user id");
  }

  try {
    const user = await User.findById(id, {
      first_name: 1,
      last_name: 1,
      location: 1,
      description: 1,
      occupation: 1,
    }).lean();

    if (!user) {
      return res.status(400).send("User not found");
    }

    res.status(200).json(user);
  } catch (err) {
    console.error("GET /user/:id error:", err);
    res.status(500).send("Server error");
  }
});

router.post("/", async (req, res) => {
  const {
    login_name,
    password,
    first_name,
    last_name,
    location,
    description,
    occupation,
  } = req.body;

  // ✅ validate bắt buộc
  if (!login_name) {
    return res.status(400).send("login_name required");
  }
  if (!password) {
    return res.status(400).send("password required");
  }
  if (!first_name) {
    return res.status(400).send("first_name required");
  }
  if (!last_name) {
    return res.status(400).send("last_name required");
  }

  try {
    // ❗ check trùng login_name
    const exists = await User.findOne({ login_name });
    if (exists) {
      return res.status(400).send("login_name already exists");
    }

    const newUser = await User.create({
      login_name,
      password, // ⚠ plain text theo yêu cầu bài
      first_name,
      last_name,
      location: location || "",
      description: description || "",
      occupation: occupation || "",
    });

    // ❗ response PHẢI có login_name (bài yêu cầu)
    res.status(200).json({
      _id: newUser._id,
      login_name: newUser.login_name,
      first_name: newUser.first_name,
      last_name: newUser.last_name,
    });
  } catch (err) {
    console.error("POST /user error:", err);
    res.status(400).send("Register failed");
  }
});

module.exports = router;
