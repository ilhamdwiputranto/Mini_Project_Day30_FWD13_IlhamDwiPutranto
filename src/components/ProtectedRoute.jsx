import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          message: "Silakan login terlebih dahulu untuk mengakses halaman tersebut.",
        }}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;
