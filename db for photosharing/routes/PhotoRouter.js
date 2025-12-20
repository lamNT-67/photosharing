// routes/PhotoRouter.js
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");

const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const FRONTEND_IMAGES_PATH =
  "C:/Users/ADMIN/Documents/photo sharing/photo-sharing frontend/public/images";
const router = express.Router();

/* ================= LOGIN CHECK ================= */
function requireLogin(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: "Not logged in" });
  }
  next();
}

/* ================= MULTER CONFIG ================= */
const fs = require("fs");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, FRONTEND_IMAGES_PATH);
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/* ================= GET /photos/photosOfUser/:id ================= */
router.get("/photosOfUser/:id", async (req, res) => {
  const userId = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ error: "Invalid user id" });
  }

  try {
    const userExists = await User.exists({ _id: userId });
    if (!userExists) {
      return res.status(400).json({ error: `No user found with id ${userId}` });
    }

    const photos = await Photo.find(
      { user_id: userId },
      { file_name: 1, date_time: 1, user_id: 1, comments: 1 }
    ).lean();

    if (!photos || photos.length === 0) {
      return res.status(200).json([]);
    }

    const commentUserIds = new Set();
    photos.forEach((p) => {
      p.comments?.forEach((c) => {
        if (c.user_id) commentUserIds.add(String(c.user_id));
      });
    });

    const users = await User.find(
      { _id: { $in: [...commentUserIds] } },
      { first_name: 1, last_name: 1 }
    ).lean();

    const id2user = {};
    users.forEach((u) => {
      id2user[String(u._id)] = u;
    });

    const result = photos.map((p) => ({
      _id: p._id,
      user_id: p.user_id,
      file_name: p.file_name,
      date_time: p.date_time,
      comments: p.comments.map((c) => ({
        _id: c._id,
        comment: c.comment,
        date_time: c.date_time,
        user: id2user[String(c.user_id)],
      })),
    }));

    res.status(200).json(result);
  } catch (err) {
    console.error("GET photosOfUser error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

/* ================= POST /photos/new ================= */
router.post(
  "/new",
  requireLogin,
  upload.single("photo"),
  async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    try {
      const newPhoto = await Photo.create({
        file_name: req.file.filename,
        date_time: new Date(),
        user_id: req.session.user._id,
        comments: [],
      });

      res.status(200).json(newPhoto);
    } catch (err) {
      console.error("Upload photo error:", err);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

module.exports = router;
