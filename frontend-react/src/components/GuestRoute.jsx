import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function GuestRoute({ children }) {
  const { isLoggedIn, loading } = useAuth();

  if (loading) {
    return <div className="loading">로딩 중...</div>;
  }

  if (isLoggedIn) {
    return <Navigate to="/posts" replace />;
  }

  return children;
}

export default GuestRoute;
