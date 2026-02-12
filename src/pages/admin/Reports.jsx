import { useEffect, useState } from "react";
import api from "../../utils/api";

export default function Reports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/borrowings").then((res) => {
      setData(res.data.data);
    });
  }, []);

  const exportPDF = () => {
    window.open(
      `${import.meta.env.VITE_API_URL}/borrowings/export`,
      "_blank"
    );
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Laporan Peminjaman</h2>
        <button
          onClick={exportPDF}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Export PDF
        </button>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Buku</th>
            <th className="p-3 text-left">Anggota</th>
            <th className="p-3 text-center">Tanggal</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.id} className="border-t">
              <td className="p-3">{r.book.title}</td>
              <td className="p-3">{r.member.name}</td>
              <td className="p-3 text-center">{r.borrow_date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
