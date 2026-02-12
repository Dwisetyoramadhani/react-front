import { useEffect, useState } from "react";
import api from "../../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function BookForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    title: "",
    author: "",
    stock: 0,
  });

  useEffect(() => {
    if (id) {
      api.get(`/books/${id}`).then((res) => {
        setForm(res.data.data);
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) {
      await api.put(`/books/${id}`, form);
    } else {
      await api.post("/books", form);
    }

    navigate("/admin/books");
  };

  return (
    <div className="max-w-xl bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold mb-4">
        {id ? "Edit Buku" : "Tambah Buku"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="Judul"
          value={form.title}
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Penulis"
          value={form.author}
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />

        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          className="w-full border p-2"
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Simpan
        </button>
      </form>
    </div>
  );
}
