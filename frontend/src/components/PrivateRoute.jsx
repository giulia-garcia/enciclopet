import { Navigate } from "react-router-dom";

export function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");

  // se não tiver token → manda para login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // se tiver token, habilita as rotas protegidas
  return children;
}
