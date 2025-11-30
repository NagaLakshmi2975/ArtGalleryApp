const userRoutes = require("./routes/userRoutes");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Art Gallery API is working");
});

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/artgallery")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => console.log("DB connection error:", err));
