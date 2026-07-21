const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "mysecretkey";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "admin"
});

db.connect((err) => {
    if (err) throw err;
    console.log("DB Connected");
});

const app = express();
const PORT = 8000;

app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

app.post("/api/register", async (req, res) => {

    const { fullname, password, email, phone } = req.body;
    if (!fullname || !email || !phone || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });
    }

    const checkEmailSql = "SELECT * FROM user WHERE email = ?";
    db.query(checkEmailSql, [email], async (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Server Error"
            });
        }

        if (result.length > 0) {
            return res.status(409).json({
                success: false,
                message: "You are already registered. Please login."
            });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const insertSql = 'INSERT INTO user (name, phone, email, password, role) VALUES(?, ?, ?, ?, ?)';
            db.query(insertSql, [fullname, phone, email, hashedPassword, "user"], (err, result) => {
                if (err) {
                    console.log("Insert Error:", err);
                    return res.status(500).json({
                        success: false,
                        message: "Registration Failed"
                    });
                }
                return res.status(201).json({
                    success: true,
                    message: "Registration Successful",
                });
            })
        } catch (error) {

            return res.status(500).json({
                success: false,
                message: "Password Hashing Failed"
            });
        }
    })
});


app.post("/api/login", async (req, res) => {
    const { email, password, loginType } = req.body;
    // console.log(req.body)

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password are required."
        });
    }

    const sql = "SELECT * FROM user WHERE email = ?";
    db.query(sql, [email], async (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Server Error"
            })
        }
        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Account not found. Please register first."
            });
        }
        const user = result[0];
        // Compare Password
        const isMatch = await bcrypt.compare(password, user.password);

        if (loginType === "admin" && user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Only admins can login here."
            });
        }

        if (loginType === "user" && user.role !== "user") {
            return res.status(403).json({
                success: false,
                message: "Only users can login here."
            });
        }
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            JWT_SECRET,
            {
                expiresIn: "1d"
            }
        )
        // Success
        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    })
})


app.get("/api/verify", (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Token not provided."
            });
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, JWT_SECRET);

        return res.status(200).json({
            success: true,
            message: "Token verified successfully.",
            user: {
                id: decoded.id,
                email: decoded.email,
                role: decoded.role
            }
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});