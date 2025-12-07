const { Sequelize } = require('sequelize');
const sequelize = require('../config/database');

const db = {};

// Import models
db.User = require('./User');
db.Supply = require('./Supply');

// Add sequelize instance and Sequelize constructor to db object
db.sequelize = sequelize;
db.Sequelize = Sequelize;

// Define associations here if needed
// Example:
// db.User.hasMany(db.Supply, { foreignKey: 'userId' });
// db.Supply.belongsTo(db.User, { foreignKey: 'userId' });

module.exports = db;
