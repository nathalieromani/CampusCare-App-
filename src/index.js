const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { PrismaClient } = require("@prisma/client");

dotenv.config();

const prisma = new PrismaClient();
const issueRoutes = require("./routes/issueRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// AUTO-CREATE A USER WHEN SERVER STARTS
async function createDefaultUser() {
  try {
    const existingUser = await prisma.user.findFirst();
    if (!existingUser) {
      await prisma.user.create({
        data: {
          email: "default@campuscare.com",
          password: "default123",
          name: "Default User",
          role: "COMMUNITY_MEMBER"
        }
      });
      console.log("✅ Default user created with ID: 1");
    } else {
      console.log("✅ User already exists");
    }
  } catch (error) {
    console.log("User creation error:", error.message);
  }
}

// Call this when server starts
createDefaultUser();

app.use("/api/issues", issueRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CampusCare API is running!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});