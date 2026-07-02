const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const employeeRoutes = require("./routes/employeeRoutes");
const loggerMiddleware = require("./middleware/loggerMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

// Routes
app.use("/employees", employeeRoutes);

app.get("/", (req, res) => {
  res.send("Employee Management API Running");
});

// MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://snehsharma415_db_user:SnehSharma@cluster0.ipaeckg.mongodb.net/ems?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((error) => {
    console.error("❌ MongoDB Connection Error:", error);
  });

// Start Server
const PORT = 5100;

app.listen(PORT, () => {
  console.log(`🚀 Server Running on Port ${PORT}`);
});