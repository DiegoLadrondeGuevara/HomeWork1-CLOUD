// db/init_db.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./students.sqlite');

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstname TEXT NOT NULL,
    lastname TEXT NOT NULL,
    gender TEXT NOT NULL,
    age TEXT
  )`, (err) => {
    if (err) {
      console.error('Error creating table:', err.message);
    } else {
      console.log('Students table created (if not exists).');
    }
  });
});

db.close();
