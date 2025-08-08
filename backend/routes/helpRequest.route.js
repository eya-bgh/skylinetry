import express from "express";
import multer from "multer";
import { createHelpRequest } from "../controllers/helpRequest.controller.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" }); // dossier pour les fichiers

router.post("/", upload.single("attachment"), createHelpRequest);

export default router;
