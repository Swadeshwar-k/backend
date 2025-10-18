const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const SECRET_KEY = 'mySecretKey'; // move to .env in production

const authService = {
  // 🔹 Register new user
  async registerUser(data) {
    const { name, mobile, email, password, role } = data;

    // check existing email
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new Error('Email already registered');
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create new user
    const user = await User.create({
      name,
      mobile,
      email,
      password: hashedPassword,
      role,
    });

    return user;
  },

  // 🔹 Login user
  async loginUser(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) throw new Error('User not found');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid password');

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      SECRET_KEY,
      { expiresIn: '1d' }
    );

    return { user, token };
  },
};

module.exports = authService;
