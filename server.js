// backend/server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('frontend'));

// Routes

// Get all bookings
app.get('/bookings', (req, res) => {
  db.query('SELECT * FROM bookings ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Create a booking
app.post('/book', (req, res) => {
  const { name, date, guests } = req.body;
  if (!name || !date || !guests) return res.status(400).json({ error: 'All fields are required' });

  db.query(
    'INSERT INTO bookings (name, date, guests) VALUES (?, ?, ?)',
    [name, date, guests],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ bookingId: result.insertId });
    }
  );
});

// Update a booking
app.put('/bookings/:id', (req, res) => {
  const { id } = req.params;
  const { name, date, guests } = req.body;

  db.query(
    'UPDATE bookings SET name=?, date=?, guests=? WHERE id=?',
    [name, date, guests, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Booking updated successfully' });
    }
  );
});

// Delete a booking
app.delete('/bookings/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM bookings WHERE id=?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Booking deleted successfully' });
  });
});

// Admin login (demo credentials)
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    res.json({ message: 'Login successful' });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Get statistics
app.get('/stats', (req, res) => {
  db.query('SELECT COUNT(*) AS totalBookings, SUM(guests) AS totalGuests, AVG(guests) AS avgGuests FROM bookings', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0]);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
