const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const moleculeRoutes = require("./routes/molecule.routes");
const predictionRoutes = require("./routes/prediction.routes");
const adminRoutes = require("./routes/admin.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/molecules", moleculeRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/admin", adminRoutes);


// MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/drug_discovery_ai")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("DB Error:", err));

app.get("/", (req, res) => {
  res.send("Drug Discovery AI Backend Running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
