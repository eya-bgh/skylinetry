import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

const roleHierarchy = {
  'Admin': 4,
  'Master': 3,
  'Team Leader': 2,
  'Agent': 1,
  'Service Provider': 1 // Niveau égal aux Agents mais permissions différentes
};

const ProtectedRoute = ({ children, minRole, exactRole }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingSpinner />;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Vérification hiérarchique
  if (minRole && roleHierarchy[user.role] < roleHierarchy[minRole]) {
    return <Navigate to="/" state={{ error: "Privilèges insuffisants" }} replace />;
  }

  // Vérification rôle exact
  if (exactRole && user.role !== exactRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;