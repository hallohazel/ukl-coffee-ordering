const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const OrderList = sequelize.define("order_list", {
    customer_name: { type: DataTypes.STRING },
    order_type: { type: DataTypes.STRING },
    order_date: { type: DataTypes.STRING },
});

module.exports = OrderList;