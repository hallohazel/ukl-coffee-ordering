const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Coffee = sequelize.define("coffee", {
    name: { type: DataTypes.STRING },
    size: { type: DataTypes.STRING },
    price: { type: DataTypes.DOUBLE },
    image: { type: DataTypes.STRING },
});

module.exports = Coffee;