import { Navigate, Outlet } from "react-router";
import { useGetCurrentAdminQuery } from "../pages/auth/authApi";

function AdminProtectedRoute() {
  const { data, isLoading, isError } = useGetCurrentAdminQuery();

  if (isLoading) {
    return <p className="p-10 text-center">Yüklənir...</p>;
  }

  if (isError || !data) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export default AdminProtectedRoute;
