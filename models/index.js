const sequelize = require("../config/db");
const User = require("./user.model");
const Coffee = require("./coffee.model");
const OrderList = require("./order_list.model");
const OrderDetail = require("./order_detail.model");

// Relasi: OrderList punya banyak OrderDetail
OrderList.hasMany(OrderDetail, { foreignKey: "order_id" });
OrderDetail.belongsTo(OrderList, { foreignKey: "order_id" });

// Relasi baru: User bisa punya banyak Order List
User.hasMany(OrderList, { foreignKey: "user_id" });
OrderList.belongsTo(User, { foreignKey: "user_id" });

// Relasi: Coffee bisa ada di banyak OrderDetail
Coffee.hasMany(OrderDetail, { foreignKey: "coffee_id" });
OrderDetail.belongsTo(Coffee, { foreignKey: "coffee_id" });

module.exports = { sequelize, User, Coffee, OrderList, OrderDetail };