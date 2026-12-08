import express from "express";
import rateLimit from "express-rate-limit";
import {
  register,
  login,
  logout,
  me
} from "../controllers/authController.js";

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  message: { message: "Too many requests. Try again later." }
});

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/logout", logout);
router.get("/me", me);

export default router;