// backend/server.js
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve images folder
app.use("/images", express.static(path.join(__dirname, "images")));

// Import products
const products = require("./products.js");

// GET all products
app.get("/api/products.js", (req, res) => {
  res.json(products);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});