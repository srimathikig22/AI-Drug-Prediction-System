const mongoose = require("mongoose");

const PredictionSchema = new mongoose.Schema({

  // basic
  moleculeId: String,
  moleculeName: String,     // ⭐ for UI display
  fileName: String,

  // compatibility (old)
  score: Number,
  effectiveness: String,
  status: String,

  // AI result
  final_result: String,
  confidence: Number,
  consistency_score: Number,
  runCount: {
    type: Number,
    default: 3
  },

  // AI suggestion
  suggested_drug: {
    type: String,
    default: ""
  },

  disease_target: {
    type: String,
    default: ""
  },

  // admin
  adminApproved: {
    type: Boolean,
    default: false
  },

  adminNotes: {
    type: String,
    default: ""
  },

  // ranking
  bestCandidate: {
    type: Boolean,
    default: false
  },

  date: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Prediction", PredictionSchema);
