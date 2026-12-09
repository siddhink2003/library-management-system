const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");
require("dotenv").config();

const app = express();

app.use(cors());

app.get("/health", (req, res) => {
    res.json({
        service: "API Gateway",
        status: "running"
    });
});

// Book Service
app.use(
    "/api/books",
    createProxyMiddleware({
        target: process.env.BOOK_SERVICE_URL,
        changeOrigin: true,
        pathRewrite: (path) => "/books" + path
    })
);

// Borrowing Service
app.use(
    "/api/borrowings",
    createProxyMiddleware({
        target: process.env.BORROWING_SERVICE_URL,
        changeOrigin: true,
        pathRewrite: (path) => {
            if (path === "/") {
                return "/borrowings";
            }
            return "/borrowings" + path;
        }
    })
);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});