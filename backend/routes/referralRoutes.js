import express from "express";
import { getReferralLink } from "../controllers/referralController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/link",protect, getReferralLink);
export default router;