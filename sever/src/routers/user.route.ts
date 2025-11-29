import express from "express";
import { UserController } from "../controllers/User.Controller";

const router = express.Router();

// POST /api/exercises
router.post("/auth/register", UserController.Register);
router.post("/auth/login", UserController.Login);

export default router;