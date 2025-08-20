// src/controllers/adminController.js
const db = require('../db/db');
const bcrypt = require('bcryptjs');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await db.query('SELECT COUNT(*) FROM users');
    const totalStores = await db.query('SELECT COUNT(*) FROM stores');
    const totalRatings = await db.query('SELECT COUNT(*) FROM ratings');

    res.json({
      totalUsers: parseInt(totalUsers.rows[0].count),
      totalStores: parseInt(totalStores.rows[0].count),
      totalRatings: parseInt(totalRatings.rows[0].count),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

const getStores = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT s.id, s.name, s.email, s.address, AVG(r.rating) AS average_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id
      ORDER BY s.name ASC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

const getUsers = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT id, name, email, address, role
      FROM users
      ORDER BY name ASC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

const addUser = async (req, res) => {
  const { name, email, password, address, role } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.query(
      'INSERT INTO users (name, email, password, address, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role',
      [name, email, hashedPassword, address, role]
    );
    res.status(201).json({ message: 'User added successfully.', user: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

const addStore = async (req, res) => {
  const { name, email, address, ownerId } = req.body;

  try {
    const result = await db.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, address, ownerId]
    );
    res.status(201).json({ message: 'Store added successfully.', store: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getDashboardStats, getStores, getUsers, addUser, addStore };