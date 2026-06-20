const mongoose = require("mongoose");

const MoleculeSchema = new mongoose.Schema({
  name: String,
  filePath: String,
  uploadedBy: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Molecule", MoleculeSchema);
