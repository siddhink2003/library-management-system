const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bookRoutes = require("./routes/books");
const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/books", bookRoutes);

app.get("/health", (req, res) => {
    res.json({
        service: "Book Catalog Service",
        status: "running"
    });
});

app.get("/db-test", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS result");

        res.json({
            database: "connected",
            result: rows[0].result
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            database: "connection failed",
            error: error.message
        });
    }
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Book Service running on port ${PORT}`);
});