const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// POST endpoint
app.post("/submit", (req, res) => {
    const { name, clg, email, admission_number } = req.body;

    if (!name || !clg || !email || !admission_number) {
        return res.status(400).json({ message: "All fields are required" });
    }

    res.json({
        success: true,
        message: "Data received successfully",
        data: { name, clg, email, admission_number }
    });
});

// Default route
app.get("/", (req, res) => {
    res.send("Welcome to Bajaj Finserv API Round 1");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
