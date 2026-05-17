const sqlite3 = require('sqlite3').verbose();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// --- THIS IS THE LINE YOU ARE LOOKING FOR ---
// It creates the physical file named 'nova.db' in your project folder
const db = new sqlite3.Database('./nova.db', (err) => {
    if (err) {
        console.error("Error opening database:", err.message);
    } else {
        console.log("Connected to the SQLite database: nova.db");
    }
});

// Create the Users table if it doesn't exist
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
    )`, (err) => {
        if (err) console.error("Table creation error:", err.message);
        else console.log("Users table is ready.");
    });
});

// Endpoint to Register (Sign Up)
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    console.log(`Registration attempt for: ${username}`);

    const query = `INSERT INTO users (username, password) VALUES (?, ?)`;
    db.run(query, [username, password], function(err) {
        if (err) {
            console.error("Insert error:", err.message);
            return res.status(400).json({ error: "Username already exists." });
        }
        console.log(`User ${username} saved with ID: ${this.lastID}`);
        res.json({ id: this.lastID, success: true });
    });
});

// Endpoint to Login (Sign In)
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    console.log(`Login attempt for: ${username}`);

    const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
    db.get(query, [username, password], (err, row) => {
        if (err) {
            console.error("Login error:", err.message);
            return res.status(500).json({ error: "Database error." });
        }
        if (row) {
            console.log(`Login successful for: ${username}`);
            res.json({ success: true, user: { username: row.username } });
        } else {
            console.log(`Login failed for: ${username}`);
            res.status(401).json({ error: "Invalid username or password." });
        }
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Database server running on http://localhost:${PORT}`);
});