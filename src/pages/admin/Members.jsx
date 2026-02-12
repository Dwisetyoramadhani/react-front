import { useEffect, useState } from "react";
import api from "../../utils/api";

export default function Members() {
  const [members, setMembers] = useState([]);

  const fetchMembers = async () => {
    const res = await api.get("/members");
    setMembers(res.data.data);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const toggleStatus = async (id) => {
    await api.patch(`/members/${id}/toggle`);
    fetchMembers();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Manajemen Anggota</h2>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Nama</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-center">Status</th>
            <th className="p-3 text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id} className="border-t">
              <td className="p-3">{m.name}</td>
              <td className="p-3">{m.email}</td>
              <td className="p-3 text-center">
                {m.active ? "Aktif" : "Nonaktif"}
              </td>
              <td className="p-3 text-center">
                <button
                  onClick={() => toggleStatus(m.id)}
                  className="bg-indigo-600 text-white px-3 py-1 rounded"
                >
                  Toggle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
