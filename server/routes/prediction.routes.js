const express = require("express");
const axios = require("axios");
const Prediction = require("../models/Prediction");
const Molecule = require("../models/Molecule");

const router = express.Router();


// ======================
// PREDICT
// ======================
router.post("/predict", async (req, res) => {
  try {

    const response = await axios.post(
      "http://127.0.0.1:8000/predict",
      req.body
    );

    const result = response.data;

    const molecule = await Molecule.findById(req.body.moleculeId);

    const prediction = await Prediction.create({
      moleculeId: req.body.moleculeId,
      moleculeName: molecule ? molecule.name : "Unknown",

      score: result.confidence,
      effectiveness: result.final_result,
      status: result.final_result,

      final_result: result.final_result,
      confidence: result.confidence,
      consistency_score: result.consistency_score,
      suggested_drug: result.suggested_drug,
      disease_target: result.disease_target,
      adminApproved: false
    });

    res.json({
      success: true,
      prediction
    });

  } catch (err) {
    console.log("AI ERROR:", err.message);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

// ================= TREND GRAPH =================
router.get("/stats/trend", async (req, res) => {
  try {
    const list = await Prediction.find().sort({ date: 1 });

    const data = list.map(p => ({
      date: p.date,
      score: p.confidence || p.score || 0
    }));

    res.json(data);
  } catch (err) {
    res.json([]);
  }
});

// ======================
// HISTORY
// ======================
router.get("/", async (req, res) => {
  const list = await Prediction.find().sort({ date: -1 });
  res.json(list);
});


// ======================
// DASHBOARD STATS
// ======================
router.get("/stats/summary", async (req, res) => {
  try {
    const list = await Prediction.find();

    const total = list.length;

    const good = list.filter(p =>
      p.final_result === "GOOD" ||
      p.status === "GOOD" ||
      p.status === "Good Candidate"
    ).length;

    const moderate = list.filter(p =>
      p.final_result === "MODERATE" ||
      p.status === "MODERATE" ||
      p.status === "Moderate Candidate"
    ).length;

    const poor = list.filter(p =>
      p.final_result === "BAD" ||
      p.status === "BAD" ||
      p.status === "Poor Candidate"
    ).length;

    res.json({
      total,
      good,
      moderate,
      poor
    });

  } catch (err) {
    res.json({ total:0, good:0, moderate:0, poor:0 });
  }
});



// ======================
// TOP MOLECULES
// ======================
router.get("/top-candidate", async (req, res) => {
  const list = await Prediction.find()
    .sort({ confidence: -1 })
    .limit(5);

  res.json(list);
});

module.exports = router;
