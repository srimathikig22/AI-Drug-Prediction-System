const express = require("express");
const multer = require("multer");
const Molecule = require("../models/Molecule");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname);
  }
});

const upload = multer({ storage });

// Upload molecule
router.post("/upload", upload.single("file"), async (req, res) => {
  const molecule = await Molecule.create({
    name: req.body.name,
    filePath: req.file.filename,
    uploadedBy: req.body.uploadedBy
  });

  res.json({ success: true, molecule });
});

// Get all
router.get("/", async (req, res) => {
  const list = await Molecule.find().sort({ date: -1 });
  res.json(list);
});

// 🧬 Get molecule graph data
router.get("/:id/graph", async (req, res) => {
  const mol = await Molecule.findById(req.params.id);

  const filePath = path.join(__dirname, "..", "uploads", mol.filePath);
  const content = fs.readFileSync(filePath, "utf-8");

  const lines = content.split("\n").slice(1);

  let nodes = {};
  let links = [];

  lines.forEach((line) => {
    if (!line.trim()) return;
    const [pair, bond] = line.split(",");
    const [a, b] = pair.split("-");

    if (!nodes[a]) nodes[a] = { id: a, group: 1 };
    if (!nodes[b]) nodes[b] = { id: b, group: 1 };

    links.push({
      source: a,
      target: b,
      value: parseInt(bond)
    });
  });

  res.json({
    nodes: Object.values(nodes),
    links: links
  });
});

// ❌ Delete molecule
router.delete("/:id", async (req, res) => {
  try {
    const mol = await Molecule.findById(req.params.id);
    if (!mol) return res.status(404).json({ success: false, message: "Not found" });

    // delete file
    const filePath = path.join(__dirname, "..", "uploads", mol.filePath);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await Molecule.findByIdAndDelete(req.params.id);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
