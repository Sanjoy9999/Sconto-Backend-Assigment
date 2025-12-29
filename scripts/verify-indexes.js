import dotenv from "dotenv";
dotenv.config({ path: "src/.env" });
import mongoose from "mongoose";
import User from "../src/models/User.model.js";
import Transaction from "../src/models/Transaction.model.js";
import RedeemedReward from "../src/models/RedeemedReward.model.js";
import fs from "fs";

async function verifyIndexes() {
  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not defined in environment variables");
    }
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("MongoDB connected");

    // Allow some time for indexes to be built if they don't exist
    await User.syncIndexes();
    await Transaction.syncIndexes();
    await RedeemedReward.syncIndexes();
    console.log("Indexes synced");

    const userIndexes = await User.collection.indexes();
    const transactionIndexes = await Transaction.collection.indexes();
    const redeemedRewardIndexes = await RedeemedReward.collection.indexes();

    const results = {
      users: userIndexes,
      transactions: transactionIndexes,
      redeemedRewards: redeemedRewardIndexes,
    };

    console.log("Index Results:", JSON.stringify(results, null, 2));

    fs.writeFileSync("indexes-output.json", JSON.stringify(results, null, 2));
    console.log("Indexes exported to indexes-output.json");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error verifying indexes:", error);
    process.exit(1);
  }
}

verifyIndexes();
