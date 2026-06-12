import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { ClinicContext } from "../context/ClinicContext";

function ProtectedRoute({ children }) {

  const { isLoggedIn } =
    useContext(ClinicContext);

  return isLoggedIn
    ? children
    : <Navigate to="/login" />;
}

export default ProtectedRoute;