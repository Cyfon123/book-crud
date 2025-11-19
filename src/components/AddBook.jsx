import React, { useState } from "react";
import BookService from "../api/bookService.js";
import { useNavigate } from "react-router-dom";
import { cacheChannel } from "../utils/broadcast.js";

export default function AddBook() {
  const [book, setBook] = useState({
    bookName: "",
    authorName: "",
    pages: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const saveBook = async (e) => {
    e.preventDefault();
    await BookService.createBook(book);
     cacheChannel.postMessage("refresh");
    navigate("/");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add New Book</h2>

      <form onSubmit={saveBook} className="flex flex-col gap-4">
        
        <input
          name="bookName"
          placeholder="Book Name"
          className="border p-2"
          value={book.bookName}
          onChange={handleChange}
        />

        <input
          name="authorName"
          placeholder="Author Name"
          className="border p-2"
          value={book.authorName}
          onChange={handleChange}
        />

        <input
          name="pages"
          placeholder="Number of Pages"
          type="number"
          className="border p-2"
          value={book.pages}
          onChange={handleChange}
        />

        <button className="bg-blue-600 text-white p-2 rounded">
          Save Book
        </button>
      </form>
    </div>
  );
}