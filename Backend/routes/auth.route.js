import express from "express";

import { signup } from "../controllers/auth.controller.js";
import { login } from "../controllers/auth.controller.js";

const router = express.Router(); // create router instance
// signup route
router.post("/signup", signup); // signup route

// login route
router.post("/login", login); 

export default router; // export router to use in other files