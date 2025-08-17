// Route guard: render children if a token exists, else redirect to /login.
import { Navigate, useLocation } from 'react-router-dom';
import { getToken } from '../services/tokenStorage';

export default function ProtectedRoute({ children }) {
  const token = getToken();
  const location = useLocation();
  return token ? children : <Navigate to="/login" replace state={{ from: location }} />;
}
