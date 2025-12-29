import Reward from "../models/RedeemedReward.model.js";
import Wallet from "../models/Wallet.model.js";
import Voucher from "../models/Voucher.model.js";
import Transaction from "../models/Transaction.model.js";
import ApiError from "../utils/ApiError.js";

export const redeemVoucherServices = async (userId, voucherId) => {
  // Find voucher by the custom string ID (e.g., 'AMZN200')
  const voucher = await Voucher.findOne({ voucherId: voucherId });
  if (!voucher || !voucher.isActive) {
    throw new ApiError(400, "Invalid or inactive voucher (check voucher code)");
  }

  const wallet = await Wallet.findOne({ userId: userId });
  if (!wallet) {
    throw new ApiError(404, "Wallet not found");
  }

  if (wallet.balance < voucher.value) {
    throw new ApiError(400, "Insufficient balance");
  }

  wallet.balance -= voucher.value;
  await wallet.save();

  await Transaction.create({
    userId,
    type: "DEBIT",
    amount: voucher.value,
    timestamp: new Date(),
  });

  const redeemedReward = await Reward.create({
    userId,
    voucherId: voucher._id, // Save the ObjectId for the reference
    redeemedAt: new Date(),
    voucherValue: voucher.value,
  });

  return redeemedReward;
};
