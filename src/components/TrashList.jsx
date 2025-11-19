import React, { useEffect, useState } from "react";
import BookService from "../api/bookService.js";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { cacheChannel } from "../utils/broadcast.js";

export default function TrashList() {
  const [deletedBooks, setDeletedBooks] = useState([]);

  useEffect(() => {
  loadDeletedBooks();

  cacheChannel.onmessage = (event) => {
    if (event.data === "refresh") {
      loadDeletedBooks();
    }
  };
}, []);


  const loadDeletedBooks = () => {
    console.log("📥 TrashList: loading deleted books...");
    BookService.getDeletedBooks().then((res) => {
      console.log("📦 TrashList got response:", res.data);
      setDeletedBooks(res.data);
    });
  };

//   const restoreBook = async (id) => {
//     await BookService.restoreBook(id);
//     loadDeletedBooks();
//   };



const restoreBook = async (id) => {
  const result = await Swal.fire({
    title: "Restore this book?",
    text: "This book will return to your main list.",
    icon: "info",
    showCancelButton: true,
    confirmButtonColor: "#28a745",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Restore"
  });

  if (result.isConfirmed) {
    await BookService.restoreBook(id);
   

    // 🔥 notify other tabs
     console.log("📢 TrashList SENDING broadcast message...");
    cacheChannel.postMessage("refresh");
     loadDeletedBooks();

    Swal.fire("Restored!", "The book is back in your list.", "success");
  }
};


  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-3xl font-bold">Deleted Books (Trash)</h1>

        <Link
          to="/"
          className="bg-blue-600 text-white px-3 py-2 rounded"
        >
          Back to Books
        </Link>
      </div>

      {deletedBooks.length === 0 ? (
        <p className="text-gray-600">No deleted books found.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">ID</th>
              <th className="border p-2">Title</th>
              <th className="border p-2">Author</th>
              <th className="border p-2">Pages</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {deletedBooks.map((book) => (
              <tr key={book.bookId} className="border bg-red-100">
                <td className="border p-2">{book.bookId}</td>
                <td className="border p-2  text-gray-500">
                  {book.bookName}
                </td>
                <td className="border p-2 text-gray-500">
                  {book.authorName}
                </td>
                <td className="border p-2 text-gray-500">
                  {book.pages}
                </td>

                <td className="border p-2">
                  <button
                    onClick={() => restoreBook(book.bookId)}
                    className="bg-yellow-600 text-white px-3 py-1 rounded"
                  >
                    Restore
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
