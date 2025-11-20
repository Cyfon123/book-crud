import axios from "axios";

const API_URL = "http://13.126.181.33:8080/book";

class BookService {
  getAllBooks() {
    return axios.get(API_URL);
  }

  createBook(book) {
    return axios.post(API_URL, book);
  }
  getBookById(bookId) {
    return axios.get(`${API_URL}/${bookId}`);
  }
  updateBook(bookId, book) {
    return axios.put(`${API_URL}/${bookId}`, book);
  }
  deleteBook(bookId) {
    return axios.delete(`${API_URL}/${bookId}`);
  }
  restoreBook(bookId) {
    return axios.put(`${API_URL}/restore/${bookId}`);
  }

  getDeletedBooks() {
    return axios.get(`${API_URL}/deleted`);
  }
}

export default new BookService();
