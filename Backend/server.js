import http from "http";
import express from "express";
import dotenv from "dotenv";

import { connectDB } from "./lib/db.js";

dotenv.config();
const app = express();

app.use(express.json());// allows server to parse incoming JSON request bodies

const PORT = process.env.PORT || 5001;

const httpServer = http.createServer(app);

httpServer.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  connectDB();
});


