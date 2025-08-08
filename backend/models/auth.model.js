// 📁 backend/routes/auth.routes.js
import express from "express";
import { 
  login,
  logout,
  checkAuth,
  refreshAccessToken
} from "../controllers/auth.controller.js";
import { verifyToken } from "../middleware/VerifyToken.js";

const router = express.Router();

// Authentification
router.post("/login", login);
router.post("/logout", logout);
router.get("/check-auth", verifyToken, checkAuth);
router.post("/refresh-token", refreshAccessToken);

export default router;