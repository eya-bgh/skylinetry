import express from "express";
import { getAllLaws, createLaw } from "../controllers/internalLaw.controller.js";

const router = express.Router();

router.get("/", getAllLaws);
router.post("/", createLaw);

export default router;
