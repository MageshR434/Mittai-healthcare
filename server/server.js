
const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "register"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Database Connected");
    }
});

// REGISTER

app.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    try {

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";

        db.query(sql, [username, email, hashedPassword], (err, result) => {

            if (err) {

                console.log(err);

                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Email already registered"
                    });
                }

                return res.status(500).json({
                    message: "Registration failed"
                });

            }

            res.status(201).json({
                message: "Registration successful"
            });

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });

    }

});

// LOGIN

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                message: "Database error"
            });

        }

        if (result.length === 0) {

            return res.json({
                message: "User not found"
            });

        }

        try {

            const user = result[0];

            const match = await bcrypt.compare(
                password,
                user.password
            );

            if (match) {

                res.json({
                    message: "Login successful",
                    user: {
                        id: user.id,
                        username: user.username,
                        email: user.email
                    }
                });

            } else {

                res.json({
                    message: "Incorrect password"
                });

            }

        } catch (error) {

            console.log(error);

            res.status(500).json({
                message: "Login failed"
            });

        }

    });

});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
