const mongoose = require("mongoose");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
require("dotenv").config();

async function checkDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    const holdingsCount = await HoldingsModel.countDocuments();
    const positionsCount = await PositionsModel.countDocuments();
    console.log(`Holdings count: ${holdingsCount}`);
    console.log(`Positions count: ${positionsCount}`);
    await mongoose.disconnect();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkDB();
