import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute() {
  const { token, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0B14] text-white">
        Loading...
      </div>
    );
  }

  return token ? <Outlet /> : <Navigate to="/" replace />;
}

export default ProtectedRoute;
