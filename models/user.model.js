// const { DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// const User = sequelize.define('User', {
//   id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//   name: { type: DataTypes.STRING(100), allowNull: false },
//   mobile: { type: DataTypes.STRING(15), allowNull: false, unique: true },
//   email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
//   role: { type: DataTypes.STRING(50), defaultValue: 'user' },
//   password: { type: DataTypes.STRING(255), allowNull: false },
// }, {
//   timestamps: true
// });

// module.exports = User;


const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const bcrypt = require('bcrypt');

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  mobile: { type: DataTypes.STRING(15), allowNull: false, unique: true },
  email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  role: { type: DataTypes.STRING(50), defaultValue: 'user' },
  password: { type: DataTypes.STRING(255), allowNull: false },
}, {
  timestamps: true,
  hooks: {
    beforeCreate: async (user) => {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }
  }
});

module.exports = User;
