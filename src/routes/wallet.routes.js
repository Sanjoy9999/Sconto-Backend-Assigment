import express from "express";
import {
  addMoney,
  redeemMoney,
  getWalletDetails,
} from "../controllers/wallet.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Route to retrieve wallet balance and transaction summary
router.get("/", authMiddleware, getWalletDetails);

// Route to add money to the wallet
router.post("/add-money", authMiddleware, addMoney);

// Route to redeem money from the wallet
router.post("/redeem", authMiddleware, redeemMoney);

export default router;
