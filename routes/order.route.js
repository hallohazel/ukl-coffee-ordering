const express = require("express");
const app = express();
const controller = require("../controllers/order.controller");
const { verifyToken } = require("../middleware/auth.middleware"); // Import middleware

// PROTEKSI: Customer harus login untuk memesan
app.post("/", verifyToken, controller.placeOrder); 

// PROTEKSI: Akses history tetap bisa, tergantung role user
app.get("/", verifyToken, controller.getOrderHistory); 

module.exports = app;