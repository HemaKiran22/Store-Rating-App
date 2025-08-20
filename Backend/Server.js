// server.js
const express = require('express');
const cors = require('cors');
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const ownerRoutes = require('./src/routes/ownerRoutes');

const app = express();
const port = 3002; // Or your chosen port

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/owner', ownerRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the rating app API!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});