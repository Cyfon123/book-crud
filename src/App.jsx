import { BrowserRouter, Routes, Route } from "react-router-dom";

import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import EditBook from "./components/EditBook";
import TrashList from "./components/TrashList";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/edit/:id" element={<EditBook />} />
        <Route path="/trash" element={<TrashList />} />
      </Routes>
    </BrowserRouter>
  );
}
