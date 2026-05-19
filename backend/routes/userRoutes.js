import express from "express";
import { userLogin, userRegister } from "../controllers/userController.js";
const router = express.Router();

router.get("/login", userLogin);
router.post("/register", userRegister);
