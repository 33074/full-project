require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const mysql = require("mysql2");

// Database Connection
const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "medimorph"
});

// Verify Connection
db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
  } else {
    console.log("✅ Database connected successfully");
    connection.release();
  }
});

// Import Routes
const authRoutes = require("./routes/authRoutes");
const recipeRoutes = require("./routes/recipeRoutes");
const residentRoutes = require("./routes/residentRoutes");
const aiRoutes = require("./routes/ai");
const dashboardRoutes = require("./routes/dashboardRoutes");
const shoppingRoutes = require("./routes/shoppingRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const mealPlanRoutes = require("./routes/mealPlanRoutes");

const app = express();

app.use(express.json());
app.use(cors({ 
  origin: ["http://localhost:5173", "http://localhost:5174"], 
  credentials: true 
}));

// Route definitions
app.use("/api/auth", authRoutes); 
app.use("/api/recipes", recipeRoutes);
app.use("/api/residents", residentRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/shopping-lists", shoppingRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/meal-plans", mealPlanRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
