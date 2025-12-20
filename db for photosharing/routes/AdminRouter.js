const express = require("express");
const router = express.Router();
const User = require("../db/userModel");

router.post("/login", async (req, res) => {
  const { login_name, password } = req.body;

  if (!login_name) {
    return res.status(400).send("login_name required");
  }
  if (!password) {
    return res.status(400).send("password required");
  }

  try {
    const user = await User.findOne({ login_name });

    if (!user) {
      return res.status(400).send("Invalid login_name");
    }

    if (user.password !== password) {
      return res.status(400).send("Incorrect password");
    }

    // lưu session
    req.session.user = {
      _id: user._id,
      login_name: user.login_name,
      first_name: user.first_name,
      last_name: user.last_name,
    };

    res.status(200).json({
      _id: user._id,
      login_name: user.login_name,
      first_name: user.first_name,
      last_name: user.last_name,
    });
  } catch (err) {
    console.error("POST /admin/login error:", err);
    res.status(400).send("Login failed");
  }
});

/* ================= POST /admin/logout ================= */
router.post("/logout", (req, res) => {
  if (!req.session.user) {
    return res.status(400).send("Not logged in");
  }

  req.session.destroy(() => {
    res.status(200).json({ message: "Logged out" });
  });
});

router.get("/session", (req, res) => {
  res.status(200).json(req.session.user || null);
});

module.exports = router;
