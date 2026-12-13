
import { useEffect, useState } from "react";

function ReadingList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newBook, setNewBook] = useState("");
  const [seconds, setSeconds] = useState(0);

  // Load books from localStorage
  useEffect(() => {
    try {
      const savedBooks = localStorage.getItem("readingBooks");

      if (savedBooks) {
        const parsedBooks = JSON.parse(savedBooks);

        if (!Array.isArray(parsedBooks)) {
          throw new Error("Invalid book data");
        }

        setBooks(parsedBooks);
      }
    } catch {
      setError("Could not load your books!");
    } finally {
      setLoading(false);
    }
  }, []);

  // Save books whenever the list changes
  useEffect(() => {
    if (!loading && !error) {
      try {
        localStorage.setItem("readingBooks", JSON.stringify(books));
      } catch {
        setError("Could not save your books!");
      }
    }
  }, [books, loading, error]);

  // Timer with cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Computed value
  const totalBooks = books.length;

  function addBook(e) {
    e.preventDefault();

    if (newBook.trim() === "") return;

    setBooks([...books, newBook.trim()]);
    setNewBook("");
  }

  function removeBook(index) {
    setBooks(books.filter((_, i) => i !== index));
  }

  if (loading) {
    return (
      <div>
        <h1>My Reading List</h1>
        <p>Loading your books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>My Reading List</h1>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>My Reading List</h1>

      <p>Total books: {totalBooks}</p>
      <p>Time on page: {seconds} seconds</p>

      {books.length === 0 ? (
        <p>Your reading list is empty. Add your first book!</p>
      ) : (
        <ul>
          {books.map((book, index) => (
            <li key={index}>
              {book}
              <button onClick={() => removeBook(index)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={addBook}>
        <input
          type="text"
          value={newBook}
          onChange={(e) => setNewBook(e.target.value)}
          placeholder="Enter book name"
        />

        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default ReadingList;
