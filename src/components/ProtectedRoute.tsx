import { Navigate, Outlet } from "react-router";
import { useGetCurrentUserQuery } from "../pages/auth/authApi";

function ProtectedRoute() {
  const { data, isLoading, isError } = useGetCurrentUserQuery();

  if (isLoading) {
    return <p className="p-10 text-center">Yüklənir...</p>;
  }

  if (isError || !data) {
    return <Navigate to="/register" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
