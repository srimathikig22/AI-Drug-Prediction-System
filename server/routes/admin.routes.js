const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Molecule = require("../models/Molecule");
const Prediction = require("../models/Prediction");


// ================= USERS =================
router.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});


// ================= MOLECULES =================
router.get("/molecules", async (req, res) => {
  const list = await Molecule.find().sort({ date: -1 });
  res.json(list);
});


// ================= GOOD CANDIDATES FOR ADMIN =================
router.get("/good-candidates", async (req, res) => {
  try {
    const list = await Prediction.find()
      .sort({ confidence: -1 });

    res.json(list);
  } catch (err) {
    res.json([]);
  }
});


// ================= APPROVE =================
router.put("/approve/:id", async (req, res) => {
  const { suggested_drug, disease_target } = req.body;

  await Prediction.findByIdAndUpdate(req.params.id, {
    adminApproved: true,
    suggested_drug,
    disease_target
  });

  res.json({ success: true });
});


// ================= DELETE =================
router.delete("/delete/:id", async (req, res) => {
  try {
    await Prediction.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.json({ success: false });
  }
});

module.exports = router;
