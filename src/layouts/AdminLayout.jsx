import { Link, Outlet } from "react-router-dom";
import { logout } from "../utils/auth";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-blue-900 text-white p-6 space-y-4">
        <h1 className="text-xl font-bold">Admin</h1>

        <nav className="space-y-2">
          <Link to="/admin/books" className="block">Buku</Link>
          <Link to="/admin/members" className="block">Anggota</Link>
          <Link to="/admin/reports" className="block">Laporan</Link>
        </nav>

        <button
          onClick={logout}
          className="mt-6 bg-red-500 px-3 py-2 rounded w-full"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
