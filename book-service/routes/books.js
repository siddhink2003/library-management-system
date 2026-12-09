const express = require("express");
const router = express.Router();

const db = require("../config/db");

// GET all books
router.get("/", async (req, res) => {
    try {
        const [books] = await db.query("SELECT * FROM books");

        res.json(books);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch books"
        });
    }
});


// GET one book
router.get("/:id", async (req, res) => {
    try {
        const [books] = await db.query(
            "SELECT * FROM books WHERE book_id = ?",
            [req.params.id]
        );

        if (books.length === 0) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.json(books[0]);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch book"
        });
    }
});


// ADD a book
router.post("/", async (req, res) => {
    try {
        const {
            title,
            author,
            category,
            isbn,
            total_copies
        } = req.body;

        const [result] = await db.query(
            `INSERT INTO books
            (title, author, category, isbn, total_copies, available_copies)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                title,
                author,
                category,
                isbn,
                total_copies,
                total_copies
            ]
        );

        res.status(201).json({
            message: "Book added successfully",
            book_id: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to add book"
        });
    }
});


// UPDATE a book
router.put("/:id", async (req, res) => {
    try {
        const {
            title,
            author,
            category,
            isbn,
            total_copies,
            available_copies
        } = req.body;

        const [result] = await db.query(
            `UPDATE books
             SET title = ?,
                 author = ?,
                 category = ?,
                 isbn = ?,
                 total_copies = ?,
                 available_copies = ?
             WHERE book_id = ?`,
            [
                title,
                author,
                category,
                isbn,
                total_copies,
                available_copies,
                req.params.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.json({
            message: "Book updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to update book"
        });
    }
});


// DELETE a book
router.delete("/:id", async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM books WHERE book_id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.json({
            message: "Book deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to delete book"
        });
    }
});


module.exports = router;