// src/controllers/authController.js
const db = require('../db/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
  const { name, email, address, password } = req.body;
  
  // Validate input
  if (!name || !email || !address || !password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  if (name.length < 20 || name.length > 60) {
    return res.status(400).json({ message: 'Name must be between 20 and 60 characters.' });
  }
  if (address.length > 400) {
    return res.status(400).json({ message: 'Address cannot exceed 400 characters.' });
  }
  const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/;
  if (!passwordRegex.test(password)) {
    return res.status(400).json({ message: 'Password must be 8-16 characters and contain at least one uppercase letter and one special character.' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.query(
      'INSERT INTO users (name, email, address, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [name, email, address, hashedPassword, 'Normal User']
    );
    res.status(201).json({ message: 'User created successfully.', user: result.rows[0] });
  } catch (error) {
    if (error.code === '23505') { // PostgreSQL unique violation error code
      return res.status(409).json({ message: 'Email already in use.' });
    }
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      'your_jwt_secret', // Replace with a strong, secure secret key
      { expiresIn: '1h' }
    );
    res.json({ message: 'Login successful.', token, user: { id: user.id, role: user.role, name: user.name } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { signup, login };