export default function BookForm({ book, onChange, onSubmit }) {
  return (
    <form
      onSubmit={onSubmit}
      className="max-w-md mx-auto bg-white shadow p-6 rounded space-y-5"
    >
      <div>
        <label className="block font-semibold">Book Name</label>
        <input
          type="text"
          name="bookName"
          value={book.bookName}
          onChange={onChange}
          className="w-full border p-2 rounded mt-1"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">Author</label>
        <input
          type="text"
          name="authorName"
          value={book.authorName}
          onChange={onChange}
          className="w-full border p-2 rounded mt-1"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">Pages</label>
        <input
          type="number"
          name="pages"
          value={book.pages}
          onChange={onChange}
          className="w-full border p-2 rounded mt-1"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded mt-3"
      >
        Save
      </button>
    </form>
  );
}
