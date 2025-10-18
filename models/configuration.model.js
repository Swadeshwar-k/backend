const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Configuration = sequelize.define('Configuration', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  configKey: { type: DataTypes.STRING(100), unique: true, allowNull: false },
  configValue: { type: DataTypes.STRING(500), allowNull: false },
  description: { type: DataTypes.STRING(255) },
}, {
  timestamps: true
});

module.exports = Configuration;
