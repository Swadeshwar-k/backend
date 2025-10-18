const sequelize = require('../config/db');

const User = require('./user.model');
const Configuration = require('./configuration.model');
const AllDaySetting = require('./alldaysetting.model');
const EachDaySetting = require('./eachdaysetting.model');
const BookingSlot = require('./bookingslot.model');
const BookingPayment = require('./bookingpayment.model');

// Sync all models
sequelize.sync({ alter: true })
  .then(() => console.log('✅ All tables created/updated'))
  .catch(err => console.error('❌ Sync error:', err));

module.exports = {
  sequelize,
  User,
  Configuration,
  AllDaySetting,
  EachDaySetting,
  BookingSlot,
  BookingPayment
};
