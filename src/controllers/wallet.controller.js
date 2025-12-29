import {
  addMoneyService,
  redeemMoneyService,
  getWalletBalanceService,
  getTransactionSummaryService,
} from "../services/wallet.service.js";
import ApiError from "../utils/ApiError.js";

export const addMoney = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { amount } = req.body;
    const wallet = await addMoneyService(userId, amount);
    res.status(200).json(wallet);
  } catch (error) {
    next(error);
  }
};

export const redeemMoney = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { amount } = req.body;
    const wallet = await redeemMoneyService(userId, amount);
    res.status(200).json(wallet);
  } catch (error) {
    next(error);
  }
};

export const getWalletDetails = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const balance = await getWalletBalanceService(userId);
    const transactions = await getTransactionSummaryService(userId);
    res.status(200).json({ balance, transactions });
  } catch (error) {
    next(error);
  }
};
