const express = require("express");
const mongoose = require("mongoose");
const Photo = require("../db/photoModel");

const router = express.Router();

router.post("/commentsOfPhoto/:photo_id", async (req, res) => {
  // ❌ chưa login
  if (!req.session.user) {
    return res.status(401).json({ error: "Not logged in" });
  }

  const photoId = req.params.photo_id;
  const { comment } = req.body;

  // ❌ invalid id
  if (!mongoose.Types.ObjectId.isValid(photoId)) {
    return res.status(400).json({ error: "Invalid photo id" });
  }

  // ❌ empty comment
  if (!comment || comment.trim() === "") {
    return res.status(400).json({ error: "Empty comment" });
  }

  try {
    const photo = await Photo.findById(photoId);
    if (!photo) {
      return res.status(400).json({ error: "Photo not found" });
    }

    // ✅ add comment
    photo.comments.push({
      comment,
      date_time: new Date(),
      user_id: req.session.user._id,
    });

    await photo.save();

    res.status(200).json({
      message: "Comment added",
    });
  } catch (err) {
    console.error("Add comment error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
