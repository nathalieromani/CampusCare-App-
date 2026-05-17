const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
const issueRoutes = require("./routes/issueRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);

app.get("/", (req, res) => {
    res.json({ message: "CampusCare API is running" });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});