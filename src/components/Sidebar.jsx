import { Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

export default function Sidebar() {
  return (
    <div className="h-screen w-64 bg-gray-900 text-white dark:bg-gray-800 flex flex-col p-6">
      <h1 className="text-2xl font-bold mb-8">📘 Book Dashboard</h1>

      <nav className="flex flex-col gap-4">
        <Link className="hover:text-blue-400" to="/">📚 Book List</Link>
        <Link className="hover:text-blue-400" to="/add">➕ Add Book</Link>
        <Link className="hover:text-blue-400" to="/trash">🗑 Deleted Books</Link>
      </nav>

      <div className="mt-auto">
        <DarkModeToggle />
      </div>
    </div>
  );
}
