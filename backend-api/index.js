import express from "express";
import cors from "cors";
import admin from "firebase-admin";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Load Firebase service account manually
const serviceAccount = JSON.parse(
  fs.readFileSync("./serviceAccountKey.json", "utf8")
);

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

// Test route
app.get("/", (req, res) => {
  res.send("Pasabuy API is running...");
});

// Test Firestore connection
app.get("/test-db", async (req, res) => {
  try {
    await db.collection("test").add({
      message: "Connected!",
      timestamp: Date.now(),
    });
    res.send("✅ Firestore connection successful!");
  } catch (error) {
    console.error("Firestore error:", error);
    res.status(500).send("❌ Firestore connection failed");
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
