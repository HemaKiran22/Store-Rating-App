// src/controllers/userController.js
const db = require('../db/db');
const bcrypt = require('bcryptjs');

const updatePassword = async (req, res) => {
  const { newPassword } = req.body;
  const userId = req.user.id;

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await db.query('UPDATE users SET password = $1 WHERE id = $2', [hashedPassword, userId]);
    res.json({ message: 'Password updated successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

const getStores = async (req, res) => {
  const { name, address } = req.query;
  const userId = req.user.id;
  let queryText = `
    SELECT s.id, s.name, s.address, s.email,
    AVG(r.rating) AS average_rating,
    (SELECT rating FROM ratings WHERE user_id = $1 AND store_id = s.id) AS user_rating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
  `;
  const queryParams = [userId];
  let whereClauses = [];
  let paramIndex = 2;

  if (name) {
    whereClauses.push(`s.name ILIKE $${paramIndex}`);
    queryParams.push(`%${name}%`);
    paramIndex++;
  }
  if (address) {
    whereClauses.push(`s.address ILIKE $${paramIndex}`);
    queryParams.push(`%${address}%`);
    paramIndex++;
  }

  if (whereClauses.length > 0) {
    queryText += ` WHERE ${whereClauses.join(' AND ')}`;
  }

  queryText += ` GROUP BY s.id ORDER BY s.name ASC`; // Sorting by name as a default

  try {
    const result = await db.query(queryText, queryParams);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

const submitRating = async (req, res) => {
  const { storeId } = req.params;
  const { rating } = req.body;
  const userId = req.user.id;

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
  }

  try {
    const existingRating = await db.query(
      'SELECT * FROM ratings WHERE user_id = $1 AND store_id = $2',
      [userId, storeId]
    );

    if (existingRating.rows.length > 0) {
      await db.query(
        'UPDATE ratings SET rating = $1 WHERE user_id = $2 AND store_id = $3',
        [rating, userId, storeId]
      );
      res.status(200).json({ message: 'Rating updated successfully.' });
    } else {
      await db.query(
        'INSERT INTO ratings (user_id, store_id, rating) VALUES ($1, $2, $3)',
        [userId, storeId, rating]
      );
      res.status(201).json({ message: 'Rating submitted successfully.' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { updatePassword, getStores, submitRating };