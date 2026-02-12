import { useEffect, useState } from "react";
import api from "../../utils/api";
export default function MemberBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("/books");
    setBooks(res.data);
  };

  const borrowBook = async (id) => {
    await api.post(`/borrow/${id}`);
    alert("Buku berhasil dipinjam");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Daftar Buku</h2>
      <div className="grid grid-cols-3 gap-4">
        {books.map((book) => (
          <div key={book.id} className="bg-white p-4 shadow rounded">
            <h3 className="font-semibold">{book.title}</h3>
            <p className="text-sm text-gray-500">{book.author}</p>
            <button
              onClick={() => borrowBook(book.id)}
              className="mt-3 bg-green-600 text-white px-3 py-1 rounded"
            >
              Pinjam
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
