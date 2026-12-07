import { Navigate } from "react-router-dom";

const isAdminTokenValid = (token) => {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    const expired = payload.exp && Date.now() > payload.exp * 1000;
    return Boolean(payload.isAdmin) && !expired;
  } catch {
    return false;
  }
};

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");

  if (!token || !isAdminTokenValid(token)) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default AdminRoute;