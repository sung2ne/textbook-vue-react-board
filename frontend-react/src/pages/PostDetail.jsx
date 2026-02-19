import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        const response = await api.get(`/posts/${id}`);
        setPost(response.data);
      } catch (err) {
        setError('게시글을 찾을 수 없습니다.');
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [id]);

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('ko-KR');
  }

  if (loading) return <div className="text-center py-5 text-muted">불러오는 중...</div>;
  if (error) return <div className="text-center py-5 text-danger">{error}</div>;
  if (!post) return null;

  return (
    <div className="container py-4" style={{ maxWidth: '800px' }}>
      <article className="card">
        <div className="card-header">
          <h1 className="h3 mb-2">{post.title}</h1>
          <p className="text-muted small mb-0">
            <span className="me-3">{post.author}</span>
            <span>{formatDate(post.created_at)}</span>
          </p>
        </div>

        <div className="card-body" style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
          {post.content}
        </div>

        <div className="card-footer">
          <button className="btn btn-outline-secondary" onClick={() => navigate('/posts')}>목록</button>
        </div>
      </article>
    </div>
  );
}

export default PostDetail;
