import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../api';

function Profile() {
  const { user } = useAuth();

  const [myPosts, setMyPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMyPosts() {
      try {
        const response = await api.get('/posts');
        const filtered = response.data.filter(
          post => post.author === user?.username
        );
        setMyPosts(filtered);
      } catch (err) {
        console.error('게시글 로드 실패:', err);
      } finally {
        setLoading(false);
      }
    }

    if (user) {
      fetchMyPosts();
    }
  }, [user]);

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('ko-KR');
  }

  if (!user) return null;

  return (
    <div className="container py-4" style={{ maxWidth: '600px' }}>
      <h1>내 프로필</h1>

      <div className="card mb-4">
        <div className="card-body d-flex align-items-center gap-3">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
            style={{ width: '80px', height: '80px', fontSize: '2rem', fontWeight: 'bold' }}
          >
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="mb-1">{user.username}</h2>
            <p className="text-muted mb-0">
              가입일: {formatDate(user.created_at)}
            </p>
          </div>
        </div>
      </div>

      <section>
        <h3 className="mb-3">내가 작성한 글</h3>

        {loading ? (
          <div className="text-center py-5 text-muted">불러오는 중...</div>
        ) : myPosts.length > 0 ? (
          <ul className="list-group">
            {myPosts.map(post => (
              <li key={post.id} className="list-group-item d-flex justify-content-between align-items-center">
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
                <span className="text-muted small">{formatDate(post.created_at)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted text-center py-4">작성한 글이 없습니다.</p>
        )}
      </section>
    </div>
  );
}

export default Profile;
