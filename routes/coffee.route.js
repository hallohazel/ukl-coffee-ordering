const express = require("express");
const app = express();
const controller = require("../controllers/coffee.controller");
const upload = require("../middleware/upload");

app.get("/", controller.getAllCoffee);
app.post("/", upload.single("image"), controller.addCoffee); // Admin only logic bisa ditambah di middleware
app.put("/:id", upload.single("image"), controller.updateCoffee);
app.delete("/:id", controller.deleteCoffee);

module.exports = app;