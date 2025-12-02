const { Coffee } = require("../models");
const fs = require("fs");

exports.getAllCoffee = async (req, res) => {
    const data = await Coffee.findAll();
    res.json(data);
};

exports.addCoffee = async (req, res) => {
    try {
        let coffee = {
            name: req.body.name,
            size: req.body.size,
            price: req.body.price,
            image: req.file ? req.file.filename : null
        };
        await Coffee.create(coffee);
        res.json({ message: "Menu added" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateCoffee = async (req, res) => {
    try {
        const id = req.params.id;
        let coffee = {
            name: req.body.name,
            size: req.body.size,
            price: req.body.price
        };
        if (req.file) {
            // Hapus gambar lama logic bisa ditambahkan disini
            coffee.image = req.file.filename;
        }
        await Coffee.update(coffee, { where: { id } });
        res.json({ message: "Menu updated" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteCoffee = async (req, res) => {
    try {
        const id = req.params.id;
        await Coffee.destroy({ where: { id } });
        res.json({ message: "Menu deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};