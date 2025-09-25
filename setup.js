// backend/setup.js
const db = require('./db');

// Create bookings table
const createBookingsTable = `
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  date DATE NOT NULL,
  guests INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

db.query(createBookingsTable, (err, results) => {
  if (err) {
    console.error('Error creating table:', err);
  } else {
    console.log('Bookings table created or already exists');
  }
  db.end(); // close connection
});
