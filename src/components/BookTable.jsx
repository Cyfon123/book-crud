import { Link } from "react-router-dom";

export default function BookTable({ books, onDelete }) {
  return (
    <table className="min-w-full mt-6 border shadow">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-3 border">ID</th>
          <th className="p-3 border">Book Name</th>
          <th className="p-3 border">Author</th>
          <th className="p-3 border">Pages</th>
          <th className="p-3 border">Actions</th>
        </tr>
      </thead>

      <tbody>
        {books.map((b) => (
          <tr key={b.bookId} className="text-center">
            <td className="border p-2">{b.bookId}</td>
            <td className="border p-2">{b.bookName}</td>
            <td className="border p-2">{b.authorName}</td>
            <td className="border p-2">{b.pages}</td>
            <td className="border p-2">
              <Link
                to={`/edit/${b.bookId}`}
                className="bg-yellow-400 px-3 py-1 rounded mr-2"
              >
                Edit
              </Link>

              <button
                onClick={() => onDelete(b.bookId)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
