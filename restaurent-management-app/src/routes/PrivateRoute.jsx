import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children, role }) => {
  const { auth } = useContext(AuthContext);

  if (!auth?.isAuth) return <Navigate to="/"></Navigate>;
  if (role && auth.role !== role) return <Navigate to="/"></Navigate>;
  return children;
};
export default PrivateRoute;
