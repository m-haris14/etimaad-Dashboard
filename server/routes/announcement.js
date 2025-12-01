import express from "express";
import {
  addAnnouncement,
  getAnnouncement,
  singleAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../Controller/announcement.js";
import authMiddleware from "../authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, addAnnouncement);
router.get("/", authMiddleware, getAnnouncement);
router.get("/:id", authMiddleware, singleAnnouncement);
router.put("/:id", authMiddleware, updateAnnouncement);
router.delete("/:id", authMiddleware, deleteAnnouncement);

export default router;
