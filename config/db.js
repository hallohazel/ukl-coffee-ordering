const Sequelize = require("sequelize");

const sequelize = new Sequelize("coffee_ordering_db", "root", "", {
    host: "localhost",
    dialect: "mysql",
    logging: false // (agar tidak memenuhi log sql)
});

module.exports = sequelize;