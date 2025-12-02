const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 8000;
// 1. IMPORT SEQUELIZE DARI FOLDER MODELS
const { sequelize } = require("./models"); 

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("uploads")); // Agar gambar bisa diakses

// Routes
const authRoute = require("./routes/auth.route");
const coffeeRoute = require("./routes/coffee.route");
const orderRoute = require("./routes/order.route");

app.use("/auth", authRoute);
app.use("/coffee", coffeeRoute);
app.use("/order", orderRoute);

// Server Run
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});