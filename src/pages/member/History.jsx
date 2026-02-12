import { useEffect, useState } from "react";
import api from "../../utils/api";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get("/my-borrowings").then((res) => {
      setHistory(res.data.data);
    });
  }, []);

  const returnBook = async (id) => {
    await api.post(`/return/${id}`);
    window.location.reload();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Riwayat Peminjaman</h2>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Buku</th>
            <th className="p-3 text-center">Status</th>
            <th className="p-3 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h) => (
            <tr key={h.id} className="border-t">
              <td className="p-3">{h.book.title}</td>
              <td className="p-3 text-center">{h.status}</td>
              <td className="p-3 text-center">
                {h.status === "borrowed" && (
                  <button
                    onClick={() => returnBook(h.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Kembalikan
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
