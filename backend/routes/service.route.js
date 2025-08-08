import express from "express";
import {
  getAllServices,
  createService,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";
import { verifyToken } from "../middleware/VerifyToken.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ✅ Tous les rôles sauf ServiceProvider peuvent consulter les services pour commander
router.get("/", verifyToken, authorizeRoles("Admin", "Master", "TeamLeader", "Agent"), getAllServices);

// ✅ Seul un ServiceProvider peut créer un service
router.post("/", verifyToken, authorizeRoles("ServiceProvider","Admin"), createService);

// ✅ Seul un ServiceProvider peut modifier un service
router.put("/:id", verifyToken, authorizeRoles("ServiceProvider"), updateService);

// ✅ Seul un ServiceProvider peut supprimer un service
router.delete("/:id", verifyToken, authorizeRoles("ServiceProvider"), deleteService);

export default router;
