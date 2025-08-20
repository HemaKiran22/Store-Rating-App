// src/controllers/ownerController.js
const db = require('../db/db');

const getDashboardData = async (req, res) => {
  const ownerId = req.user.id;

  try {
    const storeResult = await db.query('SELECT id, name FROM stores WHERE owner_id = $1', [ownerId]);
    if (storeResult.rows.length === 0) {
      return res.status(404).json({ message: 'No store found for this owner.' });
    }
    const storeId = storeResult.rows[0].id;

    const ratingsResult = await db.query(`
      SELECT r.rating, u.name as "userName", u.email as "userEmail"
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = $1
    `, [storeId]);
    
    const averageRatingResult = await db.query(
      'SELECT AVG(rating) FROM ratings WHERE store_id = $1',
      [storeId]
    );

    const averageRating = averageRatingResult.rows[0].avg;

    res.json({
      averageRating: averageRating,
      ratings: ratingsResult.rows,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { getDashboardData };