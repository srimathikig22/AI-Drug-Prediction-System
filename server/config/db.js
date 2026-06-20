const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/drug_discovery_ai");
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("DB Error:", err);
  }
};

module.exports = connectDB;
