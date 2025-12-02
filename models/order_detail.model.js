const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const OrderDetail = sequelize.define("order_detail", {
    quantity: { type: DataTypes.INTEGER },
    price: { type: DataTypes.DOUBLE }
});

module.exports = OrderDetail;