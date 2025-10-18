const db = require('../config/db');
const jwt = require('jsonwebtoken');

exports.loginAdmin = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ msg: 'Email and password required' });

  const sql = 'SELECT * FROM admin WHERE email = ?';
  db.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ msg: 'Server error' });
    if (result.length === 0) return res.status(401).json({ msg: 'Invalid email' });

    const admin = result[0];
    if (password !== admin.password) {
      return res.status(401).json({ msg: 'Incorrect password' });
    }

    const token = jwt.sign({ id: admin.id }, 'secretkey', { expiresIn: '1h' });
    res.json({ msg: 'Login successful', token });
  });
};
