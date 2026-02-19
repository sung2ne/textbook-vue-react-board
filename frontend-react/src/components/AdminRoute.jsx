import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function AdminRoute({ children }) {
  const { isLoggedIn, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="loading">로딩 중...</div>;
  }

  // 비로그인 상태
  if (!isLoggedIn) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  // 관리자가 아닌 경우
  if (user?.role !== 'admin') {
    alert('관리자 권한이 필요합니다.');
    return <Navigate to="/posts" replace />;
  }

  return children;
}

export default AdminRoute;
