import http from "http";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";

import { connectDB } from "./lib/db.js";

dotenv.config();
const app = express();

app.use(express.json());// allows server to parse incoming JSON request bodies

const PORT = process.env.PORT || 5001;

// define routes
app.use("/api/auth", authRoutes); // auth routes

const httpServer = http.createServer(app);

httpServer.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
});


