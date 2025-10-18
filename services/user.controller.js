const userService = require('../services/user.service');

const userController = {
  // POST /api/users
  async createUser(req, res) {
    try {
      const user = await userService.createUser(req.body);
      res.status(201).json({
        message: 'User created successfully',
        user,
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // GET /api/users
  async getAllUsers(req, res) {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // GET /api/users/:id
  async getUserById(req, res) {
    try {
      const user = await userService.getUserById(req.params.id);
      res.status(200).json(user);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },
};

module.exports = userController;
