import express from "express" ;
import {login,signup,logout,verifyEmail, forgotPassword, resetPassword,checkAuth,refreshAccessToken} from "../controllers/auth.controller.js"
import { verifyToken } from "../middleware/VerifyToken.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/check-auth", verifyToken, checkAuth);
router.post('/refresh-token', refreshAccessToken);


router.post("/login", login);
router.post("/logout", logout);
router.post("/forgot-password",forgotPassword)
router.post("/reset-password/:token", resetPassword);


export default router;