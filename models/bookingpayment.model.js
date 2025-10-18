const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const BookingSlot = require('./bookingslot.model');

const BookingPayment = sequelize.define('BookingPayment', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  courtType: { type: DataTypes.STRING(50), allowNull: false },
  paymentStatus: { type: DataTypes.STRING(50), defaultValue: 'not yet' },
  paymentAmount: { type: DataTypes.DECIMAL(10,2) },
  paymentMethod: { type: DataTypes.STRING(50) },
}, {
  timestamps: true
});

BookingSlot.hasOne(BookingPayment, { foreignKey: 'bookingSlotId' });
BookingPayment.belongsTo(BookingSlot, { foreignKey: 'bookingSlotId' });

module.exports = BookingPayment;
