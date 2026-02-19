import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function PostList() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 컴포넌트가 마운트될 때 데이터 로드
  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get('/posts');
      setPosts(response.data);
    } catch (err) {
      setError('게시글을 불러오는데 실패했습니다.');
      console.error('API 오류:', err);
    } finally {
      setLoading(false);
    }
  }

  function goToDetail(id) {
    navigate(`/posts/${id}`);
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR');
  }

  function truncate(text, length) {
    if (text.length <= length) return text;
    return text.slice(0, length) + '...';
  }

  // 로딩 상태
  if (loading) {
    return <div className="text-center py-5 text-muted">불러오는 중...</div>;
  }

  // 에러 상태
  if (error) {
    return <div className="text-center py-5 text-danger">{error}</div>;
  }

  return (
    <div className="container py-4" style={{ maxWidth: '800px' }}>
      <h1 className="mb-4">게시판</h1>

      {posts.length === 0 ? (
        <div className="text-center py-5 text-muted">게시글이 없습니다.</div>
      ) : (
        <div>
          {posts.map(post => (
            <article
              key={post.id}
              className="card mb-3"
              style={{ cursor: 'pointer' }}
              onClick={() => goToDetail(post.id)}
            >
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-subtitle mb-2 text-muted small">
                  <span className="me-3">{post.author}</span>
                  <span>{formatDate(post.created_at)}</span>
                </p>
                <p className="card-text text-secondary">{truncate(post.content, 100)}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostList;
