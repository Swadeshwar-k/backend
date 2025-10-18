const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user.model');

const BookingSlot = sequelize.define('BookingSlot', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  courtType: { type: DataTypes.STRING(50), allowNull: false },
  slotBookedTimeFrom: { type: DataTypes.DATE, allowNull: false },
  slotBookedTimeTo: { type: DataTypes.DATE, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  status: { type: DataTypes.STRING(20), defaultValue: 'booked' },
}, {
  timestamps: true
});

User.hasMany(BookingSlot, { foreignKey: 'userId' });
BookingSlot.belongsTo(User, { foreignKey: 'userId' });

module.exports = BookingSlot;
