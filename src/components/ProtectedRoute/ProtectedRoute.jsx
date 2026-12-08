import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    // usuários não autorizados são enviados para a página de login
    return <Navigate to="/signin" replace />;
  }

  return children;
}
