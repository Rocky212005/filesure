import express from "express";
import { makePurchase } from "../controllers/purchaseController.js";
const router = express.Router();

router.post("/", makePurchase);

export default router;
