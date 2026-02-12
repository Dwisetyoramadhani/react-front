import { Link, Outlet } from "react-router-dom";
import { logout } from "../utils/auth";

export default function MemberLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-green-800 text-white p-6 space-y-4">
        <h1 className="text-xl font-bold">Member</h1>

        <nav className="space-y-2">
          <Link to="/member/books" className="block">Buku</Link>
          <Link to="/member/history" className="block">Riwayat</Link>
          <Link to="/member/profile" className="block">Profil</Link>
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
