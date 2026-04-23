// ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const waiter = localStorage.getItem("waiter");

  return waiter ? children : <Navigate to="/" />;
};

export default ProtectedRoute;