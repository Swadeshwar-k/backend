// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const User = require('../models/user.model');

// const SECRET_KEY = 'mySecretKey'; // 👉 you can move this to .env later

// const authController = {
//   // 📝 Signup
//   async register(req, res) {
//     try {
//       const { name, mobile, email, password, role } = req.body;

//       const existingUser = await User.findOne({ where: { email } });
//       if (existingUser) {
//         return res.status(400).json({ message: 'Email already registered' });
//       }

//       const user = await User.create({ name, mobile, email, password, role });
//       res.status(201).json({ message: 'User registered successfully', user });
//     } catch (error) {
//       res.status(500).json({ error: error.message });
//     }
//   },

//   // 🔐 Login
//   async login(req, res) {
//     try {
//       const { email, password } = req.body;

//       const user = await User.findOne({ where: { email } });
//       if (!user) return res.status(404).json({ message: 'User not found' });

//       const isMatch = await bcrypt.compare(password, user.password);
//       if (!isMatch) return res.status(401).json({ message: 'Invalid password' });

//       // generate token
//       const token = jwt.sign(
//         { id: user.id, email: user.email, role: user.role },
//         SECRET_KEY,
//         { expiresIn: '1d' }
//       );

//       res.status(200).json({
//         message: 'Login successful',
//         token,
//         user: {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//           role: user.role,
//         },
//       });
//     } catch (error) {
//       res.status(500).json({ error: error.message });
//     }
//   },
// };

// module.exports = authController;

const authService = require('../services/auth.service');

const authController = {
  async register(req, res) {
    try {
      const user = await authService.registerUser(req.body);
      res.status(201).json({ message: 'User registered successfully', user });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const { user, token } = await authService.loginUser(email, password);
      res.status(200).json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  },
};

module.exports = authController;

