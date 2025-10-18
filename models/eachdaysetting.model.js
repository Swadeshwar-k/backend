const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const EachDaySetting = sequelize.define('EachDaySetting', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  courtType: { type: DataTypes.STRING(50), allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  startTime: { type: DataTypes.TIME },
  endTime: { type: DataTypes.TIME },
  isHoliday: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  timestamps: true,
  indexes: [
    { unique: true, fields: ['courtType', 'date'] }
  ]
});

module.exports = EachDaySetting;
