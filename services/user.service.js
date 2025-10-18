const User = require('../models/user.model');

const userService = {
  // ➕ Create new user
  async createUser(data) {
    try {
      // check duplicate
      const existing = await User.findOne({ where: { email: data.email } });
      if (existing) throw new Error('Email already exists');

      const user = await User.create(data);
      return user;
    } catch (err) {
      throw err;
    }
  },

  // 🔍 Get all users
  async getAllUsers() {
    return await User.findAll();
  },

  // 🔍 Get single user by ID
  async getUserById(id) {
    const user = await User.findByPk(id);
    if (!user) throw new Error('User not found');
    return user;
  },
};

module.exports = userService;
