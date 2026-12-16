import express from "express";
import { requireAuth } from "../middleware/requireAuth.js";

import {
  getAllShows,
  getShowById,
  addShow,
  updateShow,
  deleteShow
} from "../controllers/showsController.js";

const router = express.Router();

router.get("/", getAllShows);
router.get("/:id", getShowById);
router.post("/", requireAuth, addShow);
router.put("/:id", requireAuth, updateShow);
router.delete("/:id", requireAuth, deleteShow);

export default router;