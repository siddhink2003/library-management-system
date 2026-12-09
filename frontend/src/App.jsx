import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function App() {
  const [books, setBooks] = useState([]);
  const [borrowings, setBorrowings] = useState([]);

  const loadData = async () => {
    const booksResponse = await fetch(`${API}/api/books`);
    const borrowingsResponse = await fetch(`${API}/api/borrowings`);

    setBooks(await booksResponse.json());
    setBorrowings(await borrowingsResponse.json());
  };

 useEffect(() => {
  const fetchData = async () => {
    const booksResponse = await fetch(`${API}/api/books`);
    const borrowingsResponse = await fetch(`${API}/api/borrowings`);

    const booksData = await booksResponse.json();
    const borrowingsData = await borrowingsResponse.json();

    setBooks(booksData);
    setBorrowings(borrowingsData);
  };

  fetchData();
}, []);

  const borrowBook = async (bookId) => {
    await fetch(`${API}/api/borrowings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        book_id: bookId,
        patron_name: "Student"
      })
    });

    loadData();
  };

  const returnBook = async (id) => {
    await fetch(`${API}/api/borrowings/${id}/return`, {
      method: "PUT"
    });

    loadData();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Library Management System</h1>

      <h2>Available Books</h2>

      {books.map((book) => (
        <div
          key={book.book_id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px"
          }}
        >
          <h3>{book.title}</h3>
          <p>Author: {book.author}</p>
          <p>Category: {book.category}</p>
          <p>
            Available Copies: {book.available_copies}
          </p>

          <button
            onClick={() => borrowBook(book.book_id)}
            disabled={book.available_copies === 0}
          >
            Borrow
          </button>
        </div>
      ))}

      <h2>Borrowing Records</h2>

      {borrowings.map((record) => (
        <div
          key={record._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px"
          }}
        >
          <p>Patron: {record.patron_name}</p>
          <p>Book ID: {record.book_id}</p>
          <p>Status: {record.status}</p>

          {record.status === "borrowed" && (
            <button onClick={() => returnBook(record._id)}>
              Return Book
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;