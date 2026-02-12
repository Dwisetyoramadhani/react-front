import { createBrowserRouter } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";

import MemberLayout from "../layouts/MemberLayout";

import AdminBooks from "../pages/admin/Books";
import AdminMembers from "../pages/admin/Members";
import AdminReports from "../pages/admin/Reports";

import MemberBooks from "../pages/member/Books";
import MemberHistory from "../pages/member/History";
import MemberProfile from "../pages/member/Profile";
import AdminLayout from "../Layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoutes";

const router = createBrowserRouter([
  { index: true, element: <Login /> },
  { path: "/register", element: <Register /> },

  {
    path: "/admin",
    element: (
      <ProtectedRoute role="admin">
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "books", element: <AdminBooks /> },
      { path: "members", element: <AdminMembers /> },
      { path: "reports", element: <AdminReports /> },
    ],
  },

  {
    path: "/member",
    element: (
      <ProtectedRoute role="member">
        <MemberLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "books", element: <MemberBooks /> },
      { path: "history", element: <MemberHistory /> },
      { path: "profile", element: <MemberProfile /> },
    ],
  },
]);

export default router;
