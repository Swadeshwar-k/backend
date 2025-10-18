const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AllDaySetting = sequelize.define('AllDaySetting', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  courtType: { type: DataTypes.STRING(50), allowNull: false },
  everydayStartTime: { type: DataTypes.TIME, defaultValue: '12:00:00' },
  everydayEndTime: { type: DataTypes.TIME, defaultValue: '23:00:00' },
  defaultWeekdayHoliday: { type: DataTypes.STRING(50) },
}, {
  timestamps: true
});

module.exports = AllDaySetting;
