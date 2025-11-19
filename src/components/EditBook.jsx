import React, { useEffect, useState } from "react";
import BookService from "../api/bookService.js";
import { useParams, useNavigate } from "react-router-dom";
import { cacheChannel } from "../utils/broadcast.js";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    bookName: "",
    authorName: "",
    pages: ""
  });

  useEffect(() => {
    BookService.getBookById(id).then((res) => {
      setBook(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const update = async (e) => {
    e.preventDefault();
    await BookService.updateBook(id, book);
     cacheChannel.postMessage("refresh");
    navigate("/");
  };

  return (
    
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Edit Book</h2>

      <form onSubmit={update} className="flex flex-col gap-4">
        
        <input
          name="bookName"
          className="border p-2"
          value={book.bookName}
          onChange={handleChange}
        />

        <input
          name="authorName"
          className="border p-2"
          value={book.authorName}
          onChange={handleChange}
        />

        <input
          name="pages"
          type="number"
          className="border p-2"
          value={book.pages}
          onChange={handleChange}
        />



        <button className="bg-green-600 text-white p-2 rounded">
          Update Book
        </button>
      </form>
    </div>
  );
}