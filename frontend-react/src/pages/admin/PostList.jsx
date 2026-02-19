import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await api.get('/admin/posts');
        setPosts(response.data);
      } catch (err) {
        setError(err.response?.data?.error || '게시글 목록을 불러올 수 없습니다.');
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('ko-KR');
  }

  async function handleDelete(post) {
    if (!window.confirm(`'${post.title}' 게시글을 정말 삭제하시겠습니까?`)) {
      return;
    }

    try {
      await api.delete(`/admin/posts/${post.id}`);
      setPosts(posts.filter(p => p.id !== post.id));
      alert('게시글이 삭제되었습니다.');
    } catch (err) {
      alert(err.response?.data?.error || '게시글 삭제에 실패했습니다.');
    }
  }

  if (loading) return <div className="text-center py-5 text-muted">불러오는 중...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="container py-4" style={{ maxWidth: '900px' }}>
      <h1>게시글 관리</h1>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>제목</th>
            <th>작성자</th>
            <th>작성일</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </td>
              <td>{post.author || '(탈퇴회원)'}</td>
              <td>{formatDate(post.created_at)}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(post)}
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-end text-muted mt-3">총 {posts.length}개</p>
    </div>
  );
}

export default PostList;
