import express from "express";
import {
  getAllUsers,
  createTeamLeader,
  createAgent,
  upgradeToTeamLeader,
  upgradeToMaster,
  createMaster,
  getTeamHierarchy
} from "../controllers/user.controller.js";
import { verifyToken as protect } from "../middleware/VerifyToken.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
const router = express.Router();

router.get("/", protect, authorizeRoles("Admin", "Master"), getAllUsers);
router.get("/team-hierarchy", protect, getTeamHierarchy);

router.post("/create-team-leader", protect, authorizeRoles("Master"), createTeamLeader);
router.post("/create-agent", protect, authorizeRoles("TeamLeader"), createAgent);
router.post("/upgrade-to-team-leader", protect, authorizeRoles("Agent"), upgradeToTeamLeader);
router.post("/upgrade-to-master", protect, authorizeRoles("TeamLeader"), upgradeToMaster);
router.post("/create-master", protect, authorizeRoles("Admin"), createMaster);

export default router;