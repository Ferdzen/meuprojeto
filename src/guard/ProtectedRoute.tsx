import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = () => {
  const token = localStorage.getItem('token');
  
  // Se não estiver logado, redireciona para /login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver logado, renderiza a rota filha
  return <Outlet />;
};