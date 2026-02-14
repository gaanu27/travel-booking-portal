import express from "express";
import { getTravels, addTravel, updateTravel, deleteTravel } from "../controllers/travelController.js";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getTravels);
router.post("/", authMiddleware, adminMiddleware, addTravel);
router.put("/:id", authMiddleware, adminMiddleware, updateTravel);
router.delete("/:id", authMiddleware, adminMiddleware, deleteTravel);

export default router;
