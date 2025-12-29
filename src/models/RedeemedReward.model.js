import mongoose from "mongoose";

const redeemedRewardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  voucherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Voucher",
    required: true,
  },
  redeemedAt: {
    type: Date,
    default: Date.now,
  },
  voucherValue: {
    type: Number,
    required: true,
  },
});

const RedeemedReward = mongoose.model("RedeemedReward", redeemedRewardSchema);

export default RedeemedReward;
