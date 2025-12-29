import { redeemVoucherServices } from "../services/rewards.service.js";

import Voucher from "../models/Voucher.model.js";

// function to seed vouchers
export const seedVouchers = async () => {
  const count = await Voucher.countDocuments();
  if (count === 0) {
    await Voucher.insertMany([
      { voucherId: "AMZN200", brand: "Amazon", value: 200 },
      { voucherId: "ZOM100", brand: "Zomato", value: 100 },
      { voucherId: "FK300", brand: "Flipkart", value: 300 },
      { voucherId: "MYN250", brand: "Myntra", value: 250 },
      { voucherId: "SWIG150", brand: "Swiggy", value: 150 },
    ]);
    console.log("Voucher Seeded");
  }
};

export const redeemVoucher = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { voucherId } = req.params;
    const result = await redeemVoucherServices(userId, voucherId);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
