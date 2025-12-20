const express = require("express");
const app = express();
const cors = require("cors");
const session = require("express-session");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const AdminRouter = require("./routes/AdminRouter");
const CommentRouter = require("./routes/CommentRouter");
const path = require("path");

dbConnect();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use(
  session({
    secret: "photo-sharing-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
    },
  })
);

app.use("/users", require("./routes/UserRouter"));
app.use("/admin", require("./routes/AdminRouter"));

// CHECK LOGIN
app.use("/photo", (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).send("Unauthorized");
  }
  next();
}, require("./routes/PhotoRouter"));
app.use("/photos", PhotoRouter);
app.use("/comments", CommentRouter);
app.use("/images", express.static(path.join(__dirname, "images")));

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8081, () => {
  console.log("server listening on port 8081");
});

app.use((req, res, next) => {
  if (
    req.path.startsWith("/admin/login") ||
    req.path.startsWith("/admin/logout")
  ) {
    return next();
  }

  if (!req.session.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  next();
});
