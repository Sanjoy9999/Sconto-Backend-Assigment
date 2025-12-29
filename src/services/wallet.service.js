import Wallet from "../models/Wallet.model.js";
import Transaction from "../models/Transaction.model.js";
import ApiError from "../utils/ApiError.js";

export const addMoneyService = async (userId, amount) => {
  if (amount <= 0) {
    throw new ApiError(400, "Amount must be greater than zero");
  }

  const wallet = await Wallet.findOne({ userId: userId });
  if (!wallet) {
    throw new ApiError(404, "Wallet not found");
  }

  wallet.balance += amount;
  await wallet.save();

  await Transaction.create({
    userId,
    type: "CREDIT",
    amount,
    timestamp: new Date(),
  });

  return wallet;
};

export const redeemMoneyService = async (userId, amount) => {
  if (amount <= 0) {
    throw new ApiError(400, "Amount must be greater than zero");
  }

  const wallet = await Wallet.findOne({ userId: userId });
  if (!wallet) {
    throw new ApiError(404, "Wallet not found");
  }

  if (wallet.balance < amount) {
    throw new ApiError(400, "Insufficient balance");
  }

  wallet.balance -= amount;
  await wallet.save();

  await Transaction.create({
    userId,
    type: "DEBIT",
    amount,
    timestamp: new Date(),
  });

  return wallet;
};

export const getWalletBalanceService = async (userId) => {
  const wallet = await Wallet.findOne({ userId: userId });
  if (!wallet) {
    throw new ApiError(404, "Wallet not found");
  }

  return wallet.balance;
};

export const getTransactionSummaryService = async (userId) => {
  const transactions = await Transaction.find({ userId }).sort({
    timestamp: -1,
  });
  return transactions;
};
