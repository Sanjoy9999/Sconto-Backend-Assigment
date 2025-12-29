import express from 'express';
import { redeemVoucher } from '../controllers/rewards.controller.js';
import {authMiddleware} from '../middlewares/auth.middleware.js';

const router = express.Router();

// Route to redeem a voucher
router.post('/redeem/:voucherId', authMiddleware, redeemVoucher);



export default router;