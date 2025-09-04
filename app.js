const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const PORT = 8000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB connection helper
const db = new sqlite3.Database('./students.sqlite', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Route: GET and POST /students
app.route('/students')
  .get((req, res) => {
    db.all('SELECT * FROM students', [], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  })
  .post((req, res) => {
    const { firstname, lastname, gender, age } = req.body;
    const sql = `INSERT INTO students (firstname, lastname, gender, age) VALUES (?, ?, ?, ?)`;

    db.run(sql, [firstname, lastname, gender, age], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).send(`Student with id: ${this.lastID} created successfully`);
    });
  });

// Route: GET, PUT, DELETE /student/:id
app.route('/student/:id')
  .get((req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM students WHERE id = ?', [id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.status(404).send('Student not found');
      res.json(row);
    });
  })
  .put((req, res) => {
    const { id } = req.params;
    const { firstname, lastname, gender, age } = req.body;

    const sql = `UPDATE students SET firstname = ?, lastname = ?, gender = ?, age = ? WHERE id = ?`;

    db.run(sql, [firstname, lastname, gender, age, id], function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.json({
        id,
        firstname,
        lastname,
        gender,
        age
      });
    });
  })
  .delete((req, res) => {
    const { id } = req.params;
    db.run('DELETE FROM students WHERE id = ?', [id], function (err) {
      if (err) return res.status(500).json({ error: err.message });

      res.send(`The Student with id: ${id} has been deleted.`);
    });
  });

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});