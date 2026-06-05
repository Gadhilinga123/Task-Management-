const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors({
  origin: 'http://127.0.0.1:5500',
  credentials: true
}));
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'YOUR_PASSWORD', // use your password
  database: 'taskmanager'
});

db.connect(err => {
  if (err) {
    console.error('❌ Error connecting to database:', err);
    return;
  }
  console.log('✅ Connected to Database');
});


app.get('/', (req, res) => {
  db.query('SELECT * FROM taskmanagerItems', (err, results) => {
    if (err) {
      console.error('❌ Error fetching items:', err);
      return res.status(500).send('Database error');
    }
    res.json(results);
  });
});


app.post('/add-item', (req, res) => {
  const { text } = req.body;
  db.query('INSERT INTO taskmanagerItems (itemDescription) VALUES (?)', [text], (err, result) => {
    if (err) {
      console.error('❌ Error inserting item:', err);
      return res.status(500).send('Insert failed');
    }
    res.send({ message: '✅ Item added successfully', id: result.insertId });
  });
});


app.delete('/delete-item/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM taskmanagerItems WHERE ID = ?', [id], (err, result) => {
    if (err) {
      console.error('❌ Error deleting item:', err);
      return res.status(500).send('Delete failed');
    }
    res.send({ message: '🗑️ Item deleted successfully' });
  });
});


app.put('/update-item/:id', (req, res) => {
  const id = req.params.id;
  const { text } = req.body;
  db.query('UPDATE taskmanagerItems SET itemDescription = ? WHERE ID = ?', [text, id], (err, result) => {
    if (err) {
      console.error('❌ Error updating item:', err);
      return res.status(500).send('Update failed');
    }
    res.send({ message: '✏️ Item updated successfully' });
  });
});


app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
