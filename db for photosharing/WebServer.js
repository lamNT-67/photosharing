const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");

const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");

const app = express();
app.use(cors());
app.use(express.json());

// --- Routes ---
app.use("/routes/user", UserRouter);
app.use("/routes/photosOfUser", PhotoRouter);

// --- MongoDB connect ---
mongoose
  .connect(process.env.DB_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("Connected to MongoDB Atlas!");
    app.listen(3000, () => console.log("Server running on port 3000"));
  })
  .catch((err) => console.error("DB connection error:", err));
