import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function AppHeader() {
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useAuth();

  function handleLogout() {
    logout();
    navigate('/posts');
  }

  return (
    <nav className="navbar navbar-expand navbar-light bg-light px-3">
      <Link to="/posts" className="navbar-brand">게시판</Link>

      <div className="ms-auto d-flex align-items-center gap-2">
        {isLoggedIn ? (
          <>
            <span className="text-muted">{user?.username}님</span>
            <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>
              로그아웃
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline-primary btn-sm">로그인</Link>
            <Link to="/register" className="btn btn-primary btn-sm">회원가입</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default AppHeader;
