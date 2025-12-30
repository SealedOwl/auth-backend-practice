import express from "express";
import {
	registerUserController,
	loginUserController,
	getMeController,
} from "../controllers/auth.controller.js";
import jwtMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// register user
router.post("/register", registerUserController);

// login user
router.post("/login", loginUserController);

// test jwtMiddleware
router.get("/me", jwtMiddleware, getMeController);

export default router;
