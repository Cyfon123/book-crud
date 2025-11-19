import React, { useEffect, useState } from "react";
import BookService from "../api/bookService.js";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { cacheChannel } from "../utils/broadcast.js";
import Sidebar from "./Sidebar.jsx";


export default function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("bookId");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
  loadBooks();

  // listen to other tabs
  cacheChannel.onmessage = (event) => {
    console.log("📩 BookList RECEIVED message:", event.data);
    if (event.data === "refresh") {
      loadBooks();
    }
  };
}, []);


  const loadBooks = () => {
    BookService.getAllBooks().then((res) => {
      setBooks(res.data);
    });
  };

  // const deleteBook = async (bookId) => {
  //   await BookService.deleteBook(bookId);
  //   loadBooks(); // refresh list
  // };

const deleteBook = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "This book will be moved to Trash!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!"
  });

  if (result.isConfirmed) {
    await BookService.deleteBook(id);
    cacheChannel.postMessage("refresh");
    loadBooks();

    Swal.fire("Deleted!", "The book has been moved to trash.", "success");
  }
};

  const restoreBook = async (bookId) => {
    await BookService.restoreBook(bookId);
    cacheChannel.postMessage("refresh");
    loadBooks();
  };

// 🔍 SEARCH FILTER
  const filteredBooks = books.filter(
    (b) =>
      b.bookName.toLowerCase().includes(search.toLowerCase()) ||
      b.authorName.toLowerCase().includes(search.toLowerCase())
  );

  // 🔽 SORTING
  const sortedBooks = filteredBooks.sort((a, b) => {
    let fieldA = a[sortField]?.toString().toLowerCase();
    let fieldB = b[sortField]?.toString().toLowerCase();

    if (sortOrder === "asc") return fieldA > fieldB ? 1 : -1;
    return fieldA < fieldB ? 1 : -1;
  });

  // 📄 PAGINATION
  const totalPages = Math.ceil(sortedBooks.length / pageSize);
  const paginatedBooks = sortedBooks.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const changeSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

// return (
//   <div className="flex justify-center mt-10">
//     <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-6">

//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-3xl font-bold text-gray-800">📚 Book List</h1>

//         <div className="flex gap-3">
//           <Link
//             to="/add"
//             className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm"
//           >
//             ➕ Add Book
//           </Link>

//           <Link
//             to="/trash"
//             className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg shadow-sm"
//           >
//             🗑️ View Deleted
//           </Link>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="overflow-hidden rounded-lg shadow">
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="bg-blue-50 border-b">
//               <th className="p-3 text-left font-semibold text-gray-700">ID</th>
//               <th className="p-3 text-left font-semibold text-gray-700">Title</th>
//               <th className="p-3 text-left font-semibold text-gray-700">Author</th>
//               <th className="p-3 text-center font-semibold text-gray-700">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {books.map((book) => (
//               <tr
//                 key={book.bookId}
//                 className={`border-b hover:bg-gray-50 transition ${
//                   book.deleted ? "bg-red-100 text-gray-400 line-through" : ""
//                 }`}
//               >
//                 <td className="p-3">{book.bookId}</td>
//                 <td className="p-3">{book.bookName}</td>
//                 <td className="p-3">{book.authorName}</td>

//                 <td className="p-3 flex justify-center gap-3">

//                   {book.deleted ? (
//                     <button
//                       onClick={() => restoreBook(book.bookId)}
//                       className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded-lg shadow-sm"
//                     >
//                       Restore
//                     </button>
//                   ) : (
//                     <>
//                       <Link
//                         to={`/edit/${book.bookId}`}
//                         className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded-lg shadow-sm"
//                       >
//                         Edit
//                       </Link>

//                       <button
//                         onClick={() => deleteBook(book.bookId)}
//                         className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-lg shadow-sm"
//                       >
//                         Delete
//                       </button>
//                     </>
//                   )}

//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   </div>
// );
// }

 return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-8 dark:bg-gray-900 dark:text-white transition">
        <h1 className="text-3xl font-bold mb-6">📚 Book List</h1>

        {/* SEARCH BAR */}
        <input
          type="text"
          placeholder="Search books..."
          className="w-80 p-2 mb-4 border rounded dark:bg-gray-700"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* TABLE */}
        <div className="overflow-hidden rounded-xl shadow-lg">
          <table className="w-full border-collapse dark:bg-gray-800">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-700">
                <th onClick={() => changeSort("bookId")} className="p-3 cursor-pointer">
                  ID {sortField === "bookId" ? (sortOrder === "asc" ? "⬆" : "⬇") : ""}
                </th>
                <th onClick={() => changeSort("bookName")} className="p-3 cursor-pointer">
                  Title {sortField === "bookName" ? (sortOrder === "asc" ? "⬆" : "⬇") : ""}
                </th>
                <th onClick={() => changeSort("authorName")} className="p-3 cursor-pointer">
                  Author {sortField === "authorName" ? (sortOrder === "asc" ? "⬆" : "⬇") : ""}
                </th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedBooks.map((book) => (
                <tr
                  key={book.bookId}
                  className={`border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition ${
                    book.deleted ? "bg-red-100 text-gray-400 line-through" : ""
                  }`}
                >
                  <td className="p-3">{book.bookId}</td>
                  <td className="p-3">{book.bookName}</td>
                  <td className="p-3">{book.authorName}</td>

                  <td className="p-3 flex justify-center gap-3">
                    {book.deleted ? (
                      <button
                        onClick={() => restoreBook(book.bookId)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded"
                      >
                        Restore
                      </button>
                    ) : (
                      <>
                        <Link
                          to={`/edit/${book.bookId}`}
                          className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => deleteBook(book.bookId)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between mt-4">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-40"
          >
            Prev
          </button>

          <p>
            Page {page} / {totalPages}
          </p>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
