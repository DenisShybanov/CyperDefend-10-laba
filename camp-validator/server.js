const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(express.urlencoded({ extended: true }));

// === DB ===
const db = new sqlite3.Database("camp.db");

// створення таблиці
db.run(`
CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    age INTEGER,
    date TEXT
)
`);

// === GET FORM ===
app.get("/", (req, res) => {
    res.send(`
    <h2>Camp Booking</h2>
    <form method="POST" action="/submit">
        Name: <input name="name"><br>
        Email: <input name="email"><br>
        Age: <input name="age"><br>
        Date: <input name="date"><br>
        <button>Book</button>
    </form>

    <h3>Search</h3>
    <form method="GET" action="/search-bookings">
        Name: <input name="name">
        <button>Search</button>
    </form>
    `);
});

// === SAVE BOOKING ===
app.post("/submit", (req, res) => {
    const { name, email, age, date } = req.body;

    db.run(
        "INSERT INTO bookings (name, email, age, date) VALUES (?, ?, ?, ?)",
        [name, email, age, date],
        function () {
            res.send("Saved!");
        }
    );
});
/*
// TASK 1 — ВРАЗЛИВИЙ ПОШУК (SQL INJECTION)

app.get("/search-bookings", (req, res) => {
    const name = req.query.name;

    // ВРАЗЛИВО
    const query = "SELECT * FROM bookings WHERE name = '" + name + "'";

    console.log("QUERY:", query);

    db.all(query, [], (err, rows) => {
        if (err) return res.send(err.message);

        res.json(rows);
    });
});



// TASK 2 — БЕЗПЕЧНИЙ ПОШУК (ПАРАМЕТРИ)


app.get("/search-bookings", (req, res) => {
    const name = req.query.name;

    // БЕЗПЕЧНО
    db.all(
        "SELECT * FROM bookings WHERE name = ?",
        [name],
        (err, rows) => {
            if (err) return res.send(err.message);
            res.json(rows);
        }
    );
});

*/
app.listen(9000, () => {
    console.log("Server running on http://localhost:9000");
});