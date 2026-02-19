import { useState, useEffect } from 'react';
import api from '../../api';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await api.get('/admin/users');
        setUsers(response.data);
      } catch (err) {
        setError(err.response?.data?.error || '회원 목록을 불러올 수 없습니다.');
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('ko-KR');
  }

  async function handleDelete(user) {
    if (!window.confirm(`'${user.username}' 회원을 정말 삭제하시겠습니까?\n해당 회원의 게시글도 함께 삭제됩니다.`)) {
      return;
    }

    try {
      await api.delete(`/admin/users/${user.id}`);
      setUsers(users.filter(u => u.id !== user.id));
      alert('회원이 삭제되었습니다.');
    } catch (err) {
      alert(err.response?.data?.error || '회원 삭제에 실패했습니다.');
    }
  }

  if (loading) return <div className="text-center py-5 text-muted">불러오는 중...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container py-4" style={{ maxWidth: '900px' }}>
      <h1>회원 관리</h1>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>아이디</th>
            <th>역할</th>
            <th>가입일</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>
                <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                  {user.role === 'admin' ? '관리자' : '일반'}
                </span>
              </td>
              <td>{formatDate(user.created_at)}</td>
              <td>
                {user.role !== 'admin' ? (
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(user)}
                  >
                    삭제
                  </button>
                ) : (
                  <span className="text-muted">-</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-end text-muted mt-3">총 {users.length}명</p>
    </div>
  );
}

export default UserList;
