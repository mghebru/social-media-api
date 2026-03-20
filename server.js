import express from "express";
import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3001;

const connectionString = process.env.MANGOS

const client = new MongoClient(connectionString);

console.log("Mongo URI:", process.env.MANGOS);

app.get("/", async (req, res) => {
    console.log("Route was hit");
  try {
      await client.connect();
      console.log("Connected to MongoDB");

    res.json({
      message: "Successfully connected to the database!"
    });

  } catch (error) {

 console.error("MongoDB connection error:", error);

    res.status(500).json({
      message: "Failed to connect to the database."
    });

  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


